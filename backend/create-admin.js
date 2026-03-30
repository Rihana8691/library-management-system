import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './src/models/user.js';

dotenv.config();

const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        
        // Check if admin already exists
        const existingAdmin = await User.findOne({ email: 'rihanaabdellah8@gmail.com' });
        
        if (existingAdmin) {
            console.log('‚úÖ Admin user already exists!');
            console.log('Ì≥ß Email: rihanaabdellah8@gmail.com');
            console.log('Ì±§ Name:', existingAdmin.name);
            console.log('Ì¥ë Role:', existingAdmin.role);
            process.exit(0);
        }
        
        // Create admin user
        const admin = await User.create({
            name: 'Rihana Abdellah',
            email: 'rihanaabdellah8@gmail.com',
            password: 'Admin123!',
            role: 'admin',
            profile: {
                phone: 'Your-Phone-Number',
                address: {
                    country: 'Your-Country'
                }
            },
            isActive: true
        });
        
        console.log('‚úÖ Admin user created successfully!');
        console.log('Ì≥ß Email: rihanaabdellah8@gmail.com');
        console.log('Ì±§ Name: Rihana Abdellah');
        console.log('Ì¥ë Password: Admin123!');
        console.log('Ì∂î User ID:', admin._id);
        console.log('ÌæØ Role: admin');
        
        process.exit(0);
    } catch (error) {
        console.error('‚ùå Error creating admin:', error.message);
        process.exit(1);
    }
};

createAdmin();
