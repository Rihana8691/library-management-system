import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, select: false },
    role: { type: String, enum: ["member", "librarian", "admin"], default: "member" },
    profile: {
        phone: String,
        address: {
            street: String,
            city: String,
            state: String,
            zipCode: String,
            country: { type: String, default: "USA" }
        },
        profilePicture: { type: String, default: "default-avatar.png" }
    },
    membership: {
        memberId: { type: String, unique: true, sparse: true },
        tier: { type: String, enum: ["basic", "premium", "family"], default: "basic" },
        joinedDate: { type: Date, default: Date.now },
        expiryDate: Date,
        status: { type: String, enum: ["active", "expired", "suspended"], default: "active" }
    },
    stats: {
        totalBooksBorrowed: { type: Number, default: 0 },
        currentlyBorrowed: { type: Number, default: 0 },
        totalLateReturns: { type: Number, default: 0 },
        totalFinesPaid: { type: Number, default: 0 }
    },
    preferences: {
        notifications: {
            email: { type: Boolean, default: true },
            dueDateReminders: { type: Boolean, default: true }
        },
        favoriteGenres: [String]
    },
    isActive: { type: Boolean, default: true },
    lastActive: Date
}, { timestamps: true });

userSchema.pre("save", async function(next) {
    if (!this.isModified("password")) return next();
    this.password = await bcrypt.hash(this.password, 10);
    next();
});

userSchema.methods.comparePassword = async function(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

// Generate member ID before saving
// Generate member ID before saving
userSchema.pre("save", async function(next) {
    if (this.isNew && this.role === "member") {
        const count = await this.constructor.countDocuments();
        this.membership.memberId = `MEM${String(count + 1).padStart(6, "0")}`;
    }
    next();
});

const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User;