import Transaction from '../models/Transaction.js';
import Book from '../models/Book.js';
import User from '../models/User.js';

class TransactionService {
    async getActiveTransactions() {
        return await Transaction.find({ 
            status: { $in: ['active', 'overdue'] },
            type: 'borrow'
        })
            .populate('user', 'name email profile.phone')
            .populate('book', 'title author isbn')
            .sort({ 'dates.dueDate': 1 });
    }

    async returnBook(transactionId, librarianId) {
        const transaction = await Transaction.findById(transactionId);
        if (!transaction) throw new Error('Transaction not found');
        
        transaction.type = 'return';
        transaction.dates.returned = new Date();
        transaction.processedBy = librarianId;
        
        // Check if overdue
        if (transaction.dates.returned > transaction.dates.dueDate) {
            transaction.status = 'returned_late';
            const daysLate = Math.ceil((transaction.dates.returned - transaction.dates.dueDate) / (1000 * 60 * 60 * 24));
            transaction.fines = { amount: daysLate * 0.50, calculatedAt: new Date() };
        } else {
            transaction.status = 'returned';
        }
        
        await transaction.save();
        
        // Update book copies
        const book = await Book.findById(transaction.book);
        book.availableCopies += 1;
        await book.save();
        
        // Update user stats
        const user = await User.findById(transaction.user);
        user.stats.currentlyBorrowed -= 1;
        if (transaction.fines?.amount) {
            user.stats.totalFinesPaid += transaction.fines.amount;
        }
        await user.save();
        
        return transaction;
    }
}

export default new TransactionService();
