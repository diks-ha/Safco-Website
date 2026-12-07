import mongoose, { Schema } from "mongoose";

const subcategorySchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, trim: true, unique: true },
    collectionSlug: { type: String, required: true, trim: true, index: true },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true },
);

const Subcategories =
  mongoose.models.Subcategory || mongoose.model("Subcategory", subcategorySchema);

export default Subcategories;