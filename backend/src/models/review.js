import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    book: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    title: String,
    content: { type: String, required: true },
    pros: [String],
    cons: [String],
    helpful: {
        count: { type: Number, default: 0 },
        users: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }]
    },
    verifiedPurchase: { type: Boolean, default: false },
    status: {
        type: String,
        enum: ["pending", "approved", "rejected", "flagged"],
        default: "pending"
    },
    moderatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    moderatedAt: Date
}, { timestamps: true });

reviewSchema.index({ user: 1, book: 1 }, { unique: true });

reviewSchema.post("save", async function() {
    const Book = mongoose.model("Book");
    const stats = await this.constructor.aggregate([
        { $match: { book: this.book, status: "approved" } },
        { $group: {
            _id: "$book",
            avgRating: { $avg: "$rating" },
            numReviews: { $sum: 1 }
        }}
    ]);
    
    if (stats.length) {
        await Book.findByIdAndUpdate(this.book, {
            "statistics.averageRating": stats[0].avgRating,
            "statistics.totalReviews": stats[0].numReviews
        });
    }
});

export default mongoose.model("Review", reviewSchema);