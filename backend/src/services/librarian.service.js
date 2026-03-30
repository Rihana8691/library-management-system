import User from '../models/user.js';

class LibrarianService {
    async createLibrarian(adminId, librarianData) {
        // Check if admin
        const admin = await User.findById(adminId);
        if (!admin || admin.role !== 'admin') {
            throw new Error('Only administrators can create librarians');
        }
        
        // Check if email exists
        const existingUser = await User.findOne({ email: librarianData.email });
        if (existingUser) {
            throw new Error('Email already exists');
        }
        
        // Generate temporary password
        const tempPassword = this.generateTemporaryPassword();
        
        // Create librarian
        const librarian = await User.create({
            name: librarianData.name,
            email: librarianData.email,
            password: tempPassword,
            role: 'librarian',
            profile: {
                phone: librarianData.phone,
                address: librarianData.address || { country: 'USA' }
            },
            isActive: true
        });
        
        const librarianOutput = librarian.toObject();
        delete librarianOutput.password;
        
        return {
            librarian: librarianOutput,
            temporaryPassword: tempPassword
        };
    }
    
    async getAllLibrarians() {
        return await User.find({ role: 'librarian' })
            .select('-password')
            .sort({ createdAt: -1 });
    }
    
    async getLibrarianById(id) {
        const librarian = await User.findOne({ _id: id, role: 'librarian' })
            .select('-password');
        
        if (!librarian) {
            throw new Error('Librarian not found');
        }
        
        return librarian;
    }
    
    async updateLibrarian(id, updateData) {
        const librarian = await User.findOneAndUpdate(
            { _id: id, role: 'librarian' },
            {
                name: updateData.name,
                'profile.phone': updateData.phone,
                'profile.address': updateData.address,
                isActive: updateData.isActive !== undefined ? updateData.isActive : true
            },
            { new: true, runValidators: true }
        ).select('-password');
        
        if (!librarian) {
            throw new Error('Librarian not found');
        }
        
        return librarian;
    }
    
    async resetPassword(adminId, librarianId) {
        const admin = await User.findById(adminId);
        if (!admin || admin.role !== 'admin') {
            throw new Error('Only administrators can reset passwords');
        }
        
        const librarian = await User.findById(librarianId);
        if (!librarian || librarian.role !== 'librarian') {
            throw new Error('Librarian not found');
        }
        
        const newPassword = this.generateTemporaryPassword();
        librarian.password = newPassword;
        await librarian.save();
        
        return {
            librarianId: librarian._id,
            email: librarian.email,
            temporaryPassword: newPassword
        };
    }
    
    async deleteLibrarian(adminId, librarianId) {
        const admin = await User.findById(adminId);
        if (!admin || admin.role !== 'admin') {
            throw new Error('Only administrators can delete librarians');
        }
        
        const librarian = await User.findById(librarianId);
        if (!librarian || librarian.role !== 'librarian') {
            throw new Error('Librarian not found');
        }
        
        librarian.isActive = false;
        await librarian.save();
        
        return { message: 'Librarian deactivated successfully' };
    }
    
    generateTemporaryPassword() {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$';
        let password = '';
        for (let i = 0; i < 10; i++) {
            password += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return password;
    }
}

export default new LibrarianService();
