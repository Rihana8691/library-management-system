import mongoose from "mongoose";

const configurationSchema = new mongoose.Schema({
    key: { type: String, required: true, unique: true },
    category: {
        type: String,
        enum: ["borrowing_rules", "fine_settings", "notification_settings", "system_settings"],
        required: true
    },
    value: { type: mongoose.Schema.Types.Mixed, required: true },
    description: String,
    isPublic: { type: Boolean, default: false },
    dataType: {
        type: String,
        enum: ["string", "number", "boolean", "array", "object"],
        required: true
    },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    version: { type: Number, default: 1 }
}, { timestamps: true });

configurationSchema.statics.getValue = async function(key, defaultValue = null) {
    const config = await this.findOne({ key });
    return config ? config.value : defaultValue;
};

export default mongoose.model("Configuration", configurationSchema);