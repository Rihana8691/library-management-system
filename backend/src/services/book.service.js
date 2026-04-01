import Book from '../models/Book.js';

class BookService {
    async createBook(bookData) {
        const existingBook = await Book.findOne({ isbn: bookData.isbn });
        if (existingBook && bookData.isbn) {
            throw new Error('Book with this ISBN already exists');
        }
        return await Book.create(bookData);
    }

    async getAllBooks() {
        return await Book.find({ isActive: true }).sort({ createdAt: -1 });
    }

    async getBookById(id) {
        const book = await Book.findById(id);
        if (!book) throw new Error('Book not found');
        return book;
    }

    async updateBook(id, updateData) {
        const book = await Book.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
        if (!book) throw new Error('Book not found');
        return book;
    }

    async deleteBook(id) {
        const book = await Book.findByIdAndUpdate(id, { isActive: false }, { new: true });
        if (!book) throw new Error('Book not found');
        return book;
    }

    async searchBooks(query) {
        return await Book.find({
            isActive: true,
            $or: [
                { title: { $regex: query, $options: 'i' } },
                { author: { $regex: query, $options: 'i' } },
                { isbn: { $regex: query, $options: 'i' } },
                { category: { $regex: query, $options: 'i' } }
            ]
        });
    }
}

export default new BookService();
