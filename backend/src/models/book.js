import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
    isbn: { type: String, required: true, unique: true },
    title: { type: String, required: true, index: true },
    authors: [{
        name: { type: String, required: true },
        role: { type: String, enum: ["author", "editor", "translator"], default: "author" }
    }],
    publisher: {
        name: String,
        publicationDate: Date
    },
    description: String,
    categories: [String],
    tags: [String],
    details: {
        pages: Number,
        language: { type: String, default: "English" },
        format: { type: String, enum: ["hardcover", "paperback", "ebook"], default: "paperback" },
        edition: String,
        series: String
    },
    coverImage: {
        url: { type: String, default: "default-book-cover.jpg" },
        thumbnail: String
    },
    copies: [{
        copyId: { type: String, required: true },
        barcode: { type: String, unique: true, sparse: true },
        location: {
            shelf: String,
            section: String,
            floor: Number
        },
        status: {
            type: String,
            enum: ["available", "borrowed", "reserved", "maintenance", "lost", "damaged"],
            default: "available"
        },
        condition: {
            type: String,
            enum: ["new", "like new", "good", "fair", "poor"],
            default: "good"
        },
        acquisition: {
            date: { type: Date, default: Date.now },
            price: Number,
            donation: { type: Boolean, default: false }
        }
    }],
    statistics: {
        totalCopies: { type: Number, default: 0 },
        availableCopies: { type: Number, default: 0 },
        timesBorrowed: { type: Number, default: 0 },
        timesReserved: { type: Number, default: 0 },
        averageRating: { type: Number, default: 0 },
        totalReviews: { type: Number, default: 0 }
    }
}, { timestamps: true });

bookSchema.pre("save", function(next) {
    this.statistics.totalCopies = this.copies.length;
    this.statistics.availableCopies = this.copies.filter(c => c.status === "available").length;
    next();
});

export default mongoose.model("Book", bookSchema);