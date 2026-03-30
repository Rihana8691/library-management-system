import mongoose from "mongoose";

const fineSchema = new mongoose.Schema({
    fineId: { type: String, required: true, unique: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    transaction: { type: mongoose.Schema.Types.ObjectId, ref: "Transaction", required: true },
    amount: { type: Number, required: true, min: 0 },
    type: {
        type: String,
        enum: ["late_return", "damaged_book", "lost_book", "processing_fee"],
        required: true
    },
    status: {
        type: String,
        enum: ["pending", "paid", "waived", "disputed"],
        default: "pending"
    },
    dueDate: { type: Date, default: () => new Date(+new Date() + 30 * 24 * 60 * 60 * 1000) },
    payment: {
        method: { type: String, enum: ["cash", "card", "online"] },
        paidAt: Date,
        receiptNumber: String,
        processedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
    },
    dispute: {
        reason: String,
        filedAt: Date,
        status: String,
        resolvedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        resolvedAt: Date
    },
    notes: String
}, { timestamps: true });

fineSchema.pre("save", async function(next) {
    if (this.isNew) {
        const count = await this.constructor.countDocuments();
        this.fineId = `FINE${String(count + 1).padStart(8, "0")}`;
    }
    next();
});

export default mongoose.model("Fine", fineSchema);