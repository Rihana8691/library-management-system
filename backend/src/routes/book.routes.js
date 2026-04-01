import express from 'express';
import BookController from '../controllers/book.controller.js';
import { protect } from '../middlewares/auth.js';
import { authorize } from '../middlewares/auth.js';

const router = express.Router();

// Public routes (any authenticated user can view books)
router.use(protect);

router.get('/', BookController.getAllBooks);
router.get('/search', BookController.searchBooks);
router.get('/:id', BookController.getBookById);

// Admin and Librarian only routes
router.post('/', authorize('admin', 'librarian'), BookController.createBook);
router.put('/:id', authorize('admin', 'librarian'), BookController.updateBook);
router.delete('/:id', authorize('admin', 'librarian'), BookController.deleteBook);

export default router;
