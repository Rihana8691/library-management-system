import express from 'express';
import AdminController from '../controllers/admin.controller.js';
import { protect } from '../middlewares/auth.js';
import { authorize } from '../middlewares/auth.js';

const router = express.Router();

// All admin routes require authentication and admin role
router.use(protect);
router.use(authorize('admin'));

// Dashboard
router.get('/dashboard/stats', AdminController.getDashboardStats);

// Librarian Management
router.get('/librarians', AdminController.getAllLibrarians);
router.get('/librarians/:id', AdminController.getLibrarianById);
router.post('/librarians', AdminController.addLibrarian);
router.put('/librarians/:id', AdminController.updateLibrarian);
router.delete('/librarians/:id', AdminController.removeLibrarian);
router.post('/librarians/:id/reset-password', AdminController.resetLibrarianPassword);

// Admin Management
router.get('/admins', AdminController.getAllAdmins);

// Member Management
router.get('/members', AdminController.getAllMembers);

// Reports
router.get('/reports/monthly', AdminController.getMonthlyReport);
router.get('/reports/activity-logs', AdminController.getActivityLogs);

export default router;

// Member Management
router.get('/members', AdminController.getAllMembers);
