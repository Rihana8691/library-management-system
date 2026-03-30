import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema({
    transactionId: { type: String, required: true, unique: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    book: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
    copyId: { type: String, required: true },
    type: { type: String, enum: ["borrow", "return", "renew", "reserve"], required: true },
    dates: {
        borrowed: Date,
        dueDate: Date,
        returned: Date,
        renewed: Date,
        reserved: Date
    },
    status: {
        type: String,
        enum: ["pending", "active", "returned", "overdue", "returned_late", "cancelled"],
        default: "pending"
    },
    fines: {
        amount: { type: Number, default: 0 },
        paid: { type: Boolean, default: false },
        paidAt: Date,
        waivedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
    },
    condition: {
        beforeBorrow: { type: String, enum: ["new", "good", "fair", "poor"] },
        afterReturn: { type: String, enum: ["new", "good", "fair", "poor", "damaged"] }
    },
    processedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    notes: String
}, { timestamps: true });

transactionSchema.pre("save", async function(next) {
    if (this.isNew) {
        const count = await this.constructor.countDocuments();
        this.transactionId = `TXN${String(count + 1).padStart(8, "0")}`;
    }
    next();
});

export default mongoose.model("Transaction", transactionSchema);