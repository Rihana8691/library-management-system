import mongoose from 'mongoose';

const activityLogSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    action: { type: String, required: true },
    entity: {
        type: { type: String, enum: ['user', 'book', 'transaction', 'fine'] },
        id: mongoose.Schema.Types.ObjectId
    },
    details: { type: mongoose.Schema.Types.Mixed },
    ipAddress: String,
    userAgent: String
}, { timestamps: true });

export default mongoose.model('ActivityLog', activityLogSchema);
