import LibrarianService from '../services/librarian.service.js';

class LibrarianController {
    async createLibrarian(req, res, next) {
        try {
            const { name, email, phone, address } = req.body;
            const result = await LibrarianService.createLibrarian(req.user._id, {
                name,
                email,
                phone,
                address
            });
            
            res.status(201).json({
                success: true,
                message: 'Librarian created successfully',
                data: result
            });
        } catch (error) {
            next(error);
        }
    }
    
    async getAllLibrarians(req, res, next) {
        try {
            const librarians = await LibrarianService.getAllLibrarians();
            res.status(200).json({
                success: true,
                count: librarians.length,
                data: librarians
            });
        } catch (error) {
            next(error);
        }
    }
    
    async getLibrarian(req, res, next) {
        try {
            const librarian = await LibrarianService.getLibrarianById(req.params.id);
            res.status(200).json({
                success: true,
                data: librarian
            });
        } catch (error) {
            next(error);
        }
    }
    
    async updateLibrarian(req, res, next) {
        try {
            const librarian = await LibrarianService.updateLibrarian(req.params.id, req.body);
            res.status(200).json({
                success: true,
                message: 'Librarian updated successfully',
                data: librarian
            });
        } catch (error) {
            next(error);
        }
    }
    
    async resetPassword(req, res, next) {
        try {
            const result = await LibrarianService.resetPassword(req.user._id, req.params.id);
            res.status(200).json({
                success: true,
                message: 'Password reset successfully',
                data: result
            });
        } catch (error) {
            next(error);
        }
    }
    
    async deleteLibrarian(req, res, next) {
        try {
            const result = await LibrarianService.deleteLibrarian(req.user._id, req.params.id);
            res.status(200).json({
                success: true,
                message: result.message
            });
        } catch (error) {
            next(error);
        }
    }
}

export default new LibrarianController();
