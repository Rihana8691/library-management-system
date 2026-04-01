import TransactionService from '../services/transaction.service.js';

class TransactionController {
    async getActiveTransactions(req, res, next) {
        try {
            const transactions = await TransactionService.getActiveTransactions();
            res.status(200).json({ success: true, count: transactions.length, data: transactions });
        } catch (error) {
            next(error);
        }
    }

    async returnBook(req, res, next) {
        try {
            const transaction = await TransactionService.returnBook(req.params.id, req.user._id);
            res.status(200).json({ success: true, message: 'Book returned successfully', data: transaction });
        } catch (error) {
            next(error);
        }
    }
}

export default new TransactionController();
