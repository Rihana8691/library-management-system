import User from '../models/user.js';
import Book from '../models/Book.js';
import Transaction from '../models/Transaction.js';
import Fine from '../models/Fine.js';
import ActivityLog from '../models/activitylog.js';

class AdminService {
    async getDashboardStats() {
        // Count total books
        const totalBooks = await Book.countDocuments({ isActive: true });
        
        // Count total members (users with role 'member')
        const totalMembers = await User.countDocuments({ role: 'member', isActive: true });
        
        // Count total librarians (users with role 'librarian')
        const totalLibrarians = await User.countDocuments({ role: 'librarian', isActive: true });
        
        // Count total admins (users with role 'admin')
        const totalAdmins = await User.countDocuments({ role: 'admin', isActive: true });
        
        // Count active borrowings
        const booksBorrowed = await Transaction.countDocuments({ 
            status: 'active',
            type: 'borrow'
        });
        
        // Count overdue books
        const overdueBooks = await Transaction.countDocuments({
            status: 'overdue',
            'dates.dueDate': { $lt: new Date() }
        });
        
        // Calculate total fines collected
        const totalFinesCollected = await Fine.aggregate([
            { $match: { status: 'paid' } },
            { $group: { _id: null, total: { $sum: '$amount' } } }
        ]);

        return {
            totalBooks,
            totalMembers,
            totalLibrarians,
            totalAdmins,
            booksBorrowed,
            overdueBooks,
            availableBooks: totalBooks - booksBorrowed,
            totalFinesCollected: totalFinesCollected[0]?.total || 0
        };
    }

    async getAllLibrarians() {
        return await User.find({ role: 'librarian' })
            .select('-password')
            .sort({ createdAt: -1 });
    }

    async getAllAdmins() {
        return await User.find({ role: 'admin' })
            .select('-password')
            .sort({ createdAt: -1 });
    }

    async getAllMembers() {
        return await User.find({ role: 'member' })
            .select('-password')
            .sort({ createdAt: -1 });
    }

    async getLibrarianById(id) {
        const librarian = await User.findOne({ _id: id, role: 'librarian' })
            .select('-password');
        if (!librarian) throw new Error('Librarian not found');
        return librarian;
    }

    async addLibrarian(adminId, librarianData) {
        const admin = await User.findById(adminId);
        if (!admin || admin.role !== 'admin') {
            throw new Error('Only administrators can add librarians');
        }

        const existingUser = await User.findOne({ email: librarianData.email });
        if (existingUser) throw new Error('Email already exists');

        const tempPassword = this.generateTempPassword();

        const librarian = await User.create({
            name: librarianData.name,
            email: librarianData.email,
            password: tempPassword,
            role: 'librarian',
            profile: {
                phone: librarianData.phone,
                address: librarianData.address || { country: 'USA' }
            },
            isActive: true,
            createdBy: adminId
        });

        const librarianOutput = librarian.toObject();
        delete librarianOutput.password;

        await this.logActivity(adminId, 'ADD_LIBRARIAN', 'user', librarian._id, {
            name: librarian.name,
            email: librarian.email
        });

        return { librarian: librarianOutput, temporaryPassword: tempPassword };
    }

    async updateLibrarian(adminId, librarianId, updateData) {
        const admin = await User.findById(adminId);
        if (!admin || admin.role !== 'admin') {
            throw new Error('Only administrators can update librarians');
        }

        const librarian = await User.findByIdAndUpdate(
            librarianId,
            {
                name: updateData.name,
                'profile.phone': updateData.phone,
                'profile.address': updateData.address,
                isActive: updateData.isActive
            },
            { new: true, runValidators: true }
        ).select('-password');

        if (!librarian) throw new Error('Librarian not found');
        return librarian;
    }

    async removeLibrarian(adminId, librarianId) {
        const admin = await User.findById(adminId);
        if (!admin || admin.role !== 'admin') {
            throw new Error('Only administrators can remove librarians');
        }

        const librarian = await User.findById(librarianId);
        if (!librarian || librarian.role !== 'librarian') {
            throw new Error('Librarian not found');
        }

        librarian.isActive = false;
        await librarian.save();

        await this.logActivity(adminId, 'REMOVE_LIBRARIAN', 'user', librarianId, {
            name: librarian.name,
            email: librarian.email
        });

        return { message: 'Librarian removed successfully' };
    }

    async resetLibrarianPassword(adminId, librarianId) {
        const admin = await User.findById(adminId);
        if (!admin || admin.role !== 'admin') {
            throw new Error('Only administrators can reset passwords');
        }

        const librarian = await User.findById(librarianId);
        if (!librarian || librarian.role !== 'librarian') {
            throw new Error('Librarian not found');
        }

        const newPassword = this.generateTempPassword();
        librarian.password = newPassword;
        await librarian.save();

        await this.logActivity(adminId, 'RESET_PASSWORD', 'user', librarianId);

        return { email: librarian.email, temporaryPassword: newPassword };
    }

    async getMonthlyReport(year, month) {
        const startDate = new Date(year, month - 1, 1);
        const endDate = new Date(year, month, 0);

        const newMembers = await User.countDocuments({
            role: 'member',
            createdAt: { $gte: startDate, $lte: endDate }
        });

        const booksBorrowed = await Transaction.countDocuments({
            type: 'borrow',
            createdAt: { $gte: startDate, $lte: endDate }
        });

        const booksReturned = await Transaction.countDocuments({
            type: 'return',
            createdAt: { $gte: startDate, $lte: endDate }
        });

        const finesCollected = await Fine.aggregate([
            {
                $match: {
                    paidAt: { $gte: startDate, $lte: endDate },
                    status: 'paid'
                }
            },
            { $group: { _id: null, total: { $sum: '$amount' } } }
        ]);

        const popularBooks = await Transaction.aggregate([
            {
                $match: {
                    type: 'borrow',
                    createdAt: { $gte: startDate, $lte: endDate }
                }
            },
            {
                $group: {
                    _id: '$book',
                    count: { $sum: 1 }
                }
            },
            { $sort: { count: -1 } },
            { $limit: 5 },
            {
                $lookup: {
                    from: 'books',
                    localField: '_id',
                    foreignField: '_id',
                    as: 'bookInfo'
                }
            }
        ]);

        return {
            period: `${year}-${month}`,
            newMembers,
            booksBorrowed,
            booksReturned,
            finesCollected: finesCollected[0]?.total || 0,
            popularBooks: popularBooks.map(p => ({
                title: p.bookInfo[0]?.title || 'Unknown',
                borrowCount: p.count
            }))
        };
    }

    async getActivityLogs(limit = 50) {
        return await ActivityLog.find()
            .populate('user', 'name email')
            .sort({ createdAt: -1 })
            .limit(limit);
    }

    async logActivity(userId, action, entityType, entityId, details = {}) {
        await ActivityLog.create({
            user: userId,
            action,
            entity: { type: entityType, id: entityId },
            details
        });
    }

    generateTempPassword() {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$';
        let password = '';
        for (let i = 0; i < 10; i++) {
            password += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return password;
    }
}

export default new AdminService();
