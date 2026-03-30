import User from "../models/user.js";
import jwt from "jsonwebtoken";
import { JWT_SECRET, JWT_EXPIRE } from "../config/env.js";  // Changed path

class AuthService {
    async register(userData) {
        const existingUser = await User.findOne({ email: userData.email });
        if (existingUser) {
            throw new Error("Email already exists");
        }

        const user = await User.create({
            name: userData.name,
            email: userData.email,
            password: userData.password,
            profile: {
                phone: userData.phone,
                address: userData.address
            }
        });

        user.password = undefined;
        return { user };
    }

    async login(email, password, res) {
        const user = await User.findOne({ email }).select("+password");

        if (!user || !(await user.comparePassword(password))) {
            throw new Error("Invalid email or password");
        }

        if (!user.isActive) {
            throw new Error("Your account has been suspended");
        }

        const token = jwt.sign(
            { id: user._id, role: user.role },
            JWT_SECRET,
            { expiresIn: JWT_EXPIRE }
        );

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        user.password = undefined;
        return { user, token };
    }

    async changePassword(userId, currentPassword, newPassword) {
        const user = await User.findById(userId).select("+password");
        
        if (!user || !(await user.comparePassword(currentPassword))) {
            throw new Error("Current password is incorrect");
        }

        user.password = newPassword;
        await user.save();
        
        return true;
    }

    async updateProfile(userId, profileData) {
        const user = await User.findByIdAndUpdate(
            userId,
            {
                name: profileData.name,
                "profile.phone": profileData.phone,
                "profile.address": profileData.address
            },
            { new: true, runValidators: true }
        );

        if (!user) {
            throw new Error("User not found");
        }

        return user;
    }
}

export default new AuthService();