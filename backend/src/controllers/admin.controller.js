
import AdminService from '../services/admin.service.js';

class AdminController {
    async getDashboardStats(req, res, next) {
        try {
            const stats = await AdminService.getDashboardStats();
            res.status(200).json({ success: true, data: stats });
        } catch (error) {
            next(error);
        }
    }

    async getAllLibrarians(req, res, next) {
        try {
            const librarians = await AdminService.getAllLibrarians();
            res.status(200).json({ success: true, data: librarians });
        } catch (error) {
            next(error);
        }
    }

    async getLibrarianById(req, res, next) {
        try {
            const librarian = await AdminService.getLibrarianById(req.params.id);
            res.status(200).json({ success: true, data: librarian });
        } catch (error) {
            next(error);
        }
    }

    async addLibrarian(req, res, next) {
        try {
            const result = await AdminService.addLibrarian(req.user._id, req.body);
            res.status(201).json({
                success: true,
                message: 'Librarian added successfully',
                data: result
            });
        } catch (error) {
            next(error);
        }
    }

    async updateLibrarian(req, res, next) {
        try {
            const librarian = await AdminService.updateLibrarian(req.user._id, req.params.id, req.body);
            res.status(200).json({
                success: true,
                message: 'Librarian updated successfully',
                data: librarian
            });
        } catch (error) {
            next(error);
        }
    }

    async removeLibrarian(req, res, next) {
        try {
            const result = await AdminService.removeLibrarian(req.user._id, req.params.id);
            res.status(200).json({
                success: true,
                message: result.message
            });
        } catch (error) {
            next(error);
        }
    }

    async resetLibrarianPassword(req, res, next) {
        try {
            const result = await AdminService.resetLibrarianPassword(req.user._id, req.params.id);
            res.status(200).json({
                success: true,
                message: 'Password reset successfully',
                data: result
            });
        } catch (error) {
            next(error);
        }
    }

    async getAllAdmins(req, res, next) {
        try {
            const admins = await AdminService.getAllAdmins();
            res.status(200).json({ success: true, data: admins });
        } catch (error) {
            next(error);
        }
    }

    async getAllMembers(req, res, next) {
        try {
            const members = await AdminService.getAllMembers();
            res.status(200).json({ success: true, data: members });
        } catch (error) {
            next(error);
        }
    }

    async getMonthlyReport(req, res, next) {
        try {
            const { year, month } = req.query;
            const report = await AdminService.getMonthlyReport(parseInt(year), parseInt(month));
            res.status(200).json({ success: true, data: report });
        } catch (error) {
            next(error);
        }
    }

    async getActivityLogs(req, res, next) {
        try {
            const limit = parseInt(req.query.limit) || 50;
            const logs = await AdminService.getActivityLogs(limit);
            res.status(200).json({ success: true, data: logs });
        } catch (error) {
            next(error);
        }
    }
}

export default new AdminController();
