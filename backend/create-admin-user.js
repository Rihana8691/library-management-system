import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './src/models/User.js';
import bcrypt from 'bcryptjs';

dotenv.config();

const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        
        const email = 'rihanaabdellah94@gmail.com';
        const password = 'ilham3839';
        
        // Check if user already exists
        const existingUser = await User.findOne({ email });
        
        if (existingUser) {
            console.log('⚠️ User already exists!');
            console.log('Email:', existingUser.email);
            console.log('Role:', existingUser.role);
            console.log('Active:', existingUser.isActive);
            
            // Update role to admin if needed
            if (existingUser.role !== 'admin') {
                existingUser.role = 'admin';
                await existingUser.save();
                console.log('✅ Updated user role to admin');
            }
            process.exit(0);
        }
        
        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Create new admin user
        const admin = await User.create({
            name: 'Rihana Abdellah',
            email: email,
            password: hashedPassword,
            role: 'admin',
            profile: {
                phone: 'Your-Phone-Number',
                address: {
                    country: 'Ethiopia'
                }
            },
            isActive: true
        });
        
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('✅ ADMIN USER CREATED SUCCESSFULLY!');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('��� Email:', email);
        console.log('��� Password:', password);
        console.log('��� Name: Rihana Abdellah');
        console.log('��� Role: admin');
        console.log('��� User ID:', admin._id);
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        
        process.exit(0);
    } catch (error) {
        console.error('❌ Error creating admin:', error.message);
        process.exit(1);
    }
};

createAdmin();
