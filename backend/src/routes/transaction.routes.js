import express from 'express';
import TransactionController from '../controllers/transaction.controller.js';
import { protect } from '../middlewares/auth.js';
import { authorize } from '../middlewares/auth.js';

const router = express.Router();

router.use(protect);
router.use(authorize('admin', 'librarian'));

router.get('/active', TransactionController.getActiveTransactions);
router.post('/:id/return', TransactionController.returnBook);

export default router;
