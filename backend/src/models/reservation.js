import mongoose from "mongoose";

const reservationSchema = new mongoose.Schema({
    reservationId: { type: String, required: true, unique: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    book: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
    queuePosition: { type: Number, required: true },
    status: {
        type: String,
        enum: ["active", "ready_for_pickup", "picked_up", "expired", "cancelled", "fulfilled"],
        default: "active"
    },
    reservationDate: { type: Date, default: Date.now },
    readyForPickupDate: Date,
    expiryDate: {
        type: Date,
        default: () => new Date(+new Date() + 3 * 24 * 60 * 60 * 1000)
    },
    notificationSent: {
        ready: { type: Boolean, default: false },
        expiry: { type: Boolean, default: false }
    },
    convertedToTransaction: { type: mongoose.Schema.Types.ObjectId, ref: "Transaction" }
}, { timestamps: true });

reservationSchema.pre("save", async function(next) {
    if (this.isNew) {
        const count = await this.constructor.countDocuments();
        this.reservationId = `RES${String(count + 1).padStart(8, "0")}`;
    }
    next();
});

export default mongoose.model("Reservation", reservationSchema);