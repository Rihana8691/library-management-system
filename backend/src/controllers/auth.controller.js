import AuthService from '../services/auth.service.js';
import User from '../models/User.js';

class AuthController {
    async register(req, res, next) {
        try {
            const { email, phone, ...userData } = req.body;
            
            // Check if user exists
            const existingUser = await User.findOne({ email });
            if (existingUser) {
                return res.status(400).json({
                    success: false,
                    message: 'Email already exists'
                });
            }
            
            // Create user
            const user = await AuthService.register({
                ...userData,
                email,
                profile: { phone, ...userData.profile }
            });
            
            res.status(201).json({
                success: true,
                message: 'Registration successful',
                data: { user }
            });
        } catch (error) {
            next(error);
        }
    }

    async login(req, res, next) {
        try {
            const { email, password } = req.body;
            const result = await AuthService.login(email, password, res);
            res.status(200).json({
                success: true,
                message: 'Login successful',
                data: result
            });
        } catch (error) {
            next(error);
        }
    }

    async logout(req, res, next) {
        try {
            res.clearCookie('token');
            res.status(200).json({
                success: true,
                message: 'Logout successful'
            });
        } catch (error) {
            next(error);
        }
    }

    async getMe(req, res, next) {
        try {
            res.status(200).json({
                success: true,
                data: { user: req.user }
            });
        } catch (error) {
            next(error);
        }
    }

    async changePassword(req, res, next) {
        try {
            const { currentPassword, newPassword } = req.body;
            await AuthService.changePassword(req.user._id, currentPassword, newPassword);
            res.status(200).json({
                success: true,
                message: 'Password changed successfully'
            });
        } catch (error) {
            next(error);
        }
    }

    async updateProfile(req, res, next) {
        try {
            const user = await AuthService.updateProfile(req.user._id, req.body);
            res.status(200).json({
                success: true,
                message: 'Profile updated successfully',
                data: { user }
            });
        } catch (error) {
            next(error);
        }
    }
}

export default new AuthController();
