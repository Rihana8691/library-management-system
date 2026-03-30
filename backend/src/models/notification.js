import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    type: {
        type: String,
        enum: [
            "due_date_reminder", "overdue_alert", "reservation_ready",
            "borrow_confirmation", "return_confirmation", "fine_incurred",
            "membership_expiry", "welcome_message", "book_available"
        ],
        required: true
    },
    title: { type: String, required: true },
    message: { type: String, required: true },
    data: {
        transactionId: String,
        bookId: String,
        bookTitle: String,
        fineAmount: Number,
        dueDate: Date,
        reservationId: String
    },
    priority: { type: String, enum: ["low", "medium", "high"], default: "medium" },
    readAt: Date,
    actionUrl: String,
    expiresAt: Date
}, { timestamps: true });

notificationSchema.methods.markAsRead = function() {
    this.readAt = new Date();
    return this.save();
};

export default mongoose.model("Notification", notificationSchema);