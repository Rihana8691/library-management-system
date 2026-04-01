import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';

import { loadEnv } from './src/config/env.js';
import connectDB from './src/config/db.js';
import errorHandler from "./src/middlewares/errorHandler.js";

import authRoutes from "./src/routes/auth.routes.js";
import librarianRoutes from "./src/routes/librarian.routes.js";
import adminRoutes from "./src/routes/admin.routes.js";

loadEnv();

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    credentials: true
}));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/librarians', librarianRoutes);
app.use('/api/admin', adminRoutes);

// Health check route
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        message: 'Server is running'
    });
});

// Debug route - test if server works
app.get('/debug-routes', (req, res) => {
    const routes = [];

    app._router.stack.forEach((middleware) => {
        if (middleware.route) {
            routes.push(middleware.route.path);
        } else if (middleware.name === 'router') {
            middleware.handle.stack.forEach((handler) => {
                if (handler.route) {
                    routes.push(handler.route.path);
                }
            });
        }
    });

    res.json(routes);
});

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Connect DB and start server
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Ì∫Ä Server running on port ${PORT}`);
    });
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
    console.log('‚ùå UNHANDLED REJECTION! Shutting down...');
    console.log(err.name, err.message);
    process.exit(1);
});
