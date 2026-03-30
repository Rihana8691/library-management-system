import mongoose from "mongoose";

const activityLogSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", index: true },
    action: { type: String, required: true },
    entity: {
        type: { type: String, enum: ["user", "book", "transaction", "fine", "review"] },
        id: mongoose.Schema.Types.ObjectId,
        name: String
    },
    details: mongoose.Schema.Types.Mixed,
    ipAddress: String,
    userAgent: String,
    status: { type: String, enum: ["success", "failure"], default: "success" },
    errorMessage: String
}, { timestamps: true });

activityLogSchema.index({ createdAt: -1 });

export default mongoose.model("ActivityLog", activityLogSchema);