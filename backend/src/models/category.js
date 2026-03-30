import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    description: String,
    parentCategory: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
    image: String,
    isActive: { type: Boolean, default: true },
    bookCount: { type: Number, default: 0 },
    metadata: {
        createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
    }
}, { timestamps: true });

categorySchema.virtual("subcategories", {
    ref: "Category",
    localField: "_id",
    foreignField: "parentCategory"
});

export default mongoose.model("Category", categorySchema);