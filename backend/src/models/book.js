import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    isbn: { type: String, unique: true, sparse: true },
    category: { type: String, required: true },
    publisher: String,
    publicationYear: Number,
    totalCopies: { type: Number, required: true, default: 1 },
    availableCopies: { type: Number, required: true, default: 1 },
    description: { type: String, maxlength: 2000 },
    coverImage: { type: String, default: 'default-book.jpg' },
    location: { type: String, default: 'Main Shelf' },
    isActive: { type: Boolean, default: true }
}, { timestamps: true });

// Update available copies when total copies change
bookSchema.pre('save', function(next) {
    if (this.isModified('totalCopies')) {
        const borrowed = this.totalCopies - this.availableCopies;
        this.availableCopies = this.totalCopies - borrowed;
    }
    next();
});

export default mongoose.model('Book', bookSchema);
