import BookService from '../services/book.service.js';

class BookController {
    async createBook(req, res, next) {
        try {
            const book = await BookService.createBook(req.body);
            res.status(201).json({ success: true, message: 'Book created successfully', data: book });
        } catch (error) {
            next(error);
        }
    }

    async getAllBooks(req, res, next) {
        try {
            const books = await BookService.getAllBooks();
            res.status(200).json({ success: true, count: books.length, data: books });
        } catch (error) {
            next(error);
        }
    }

    async getBookById(req, res, next) {
        try {
            const book = await BookService.getBookById(req.params.id);
            res.status(200).json({ success: true, data: book });
        } catch (error) {
            next(error);
        }
    }

    async updateBook(req, res, next) {
        try {
            const book = await BookService.updateBook(req.params.id, req.body);
            res.status(200).json({ success: true, message: 'Book updated successfully', data: book });
        } catch (error) {
            next(error);
        }
    }

    async deleteBook(req, res, next) {
        try {
            const book = await BookService.deleteBook(req.params.id);
            res.status(200).json({ success: true, message: 'Book deleted successfully', data: book });
        } catch (error) {
            next(error);
        }
    }

    async searchBooks(req, res, next) {
        try {
            const books = await BookService.searchBooks(req.query.q);
            res.status(200).json({ success: true, count: books.length, data: books });
        } catch (error) {
            next(error);
        }
    }
}

export default new BookController();
