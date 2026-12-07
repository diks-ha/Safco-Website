import mongoose, { Schema } from "mongoose";

const collectionSchema = new Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    slug: { type: String, unique: true, sparse: true, trim: true },
    image: { type: String, default: "" },
    description: { type: String, default: "" },
    fullDescription: { type: String, default: "" },
    features: { type: String, default: "" },
    specs: { type: String, default: "" },
    engineeringImage: { type: String, default: "" },
    seoTitle: { type: String, default: "" },
    seoDescription: { type: String, default: "" },
    seoContent:{ type: String, default: "" },
    isLive: { type: Boolean, default: true },
  },
  { timestamps: true },
);

const Collections =
  mongoose.models.Collection || mongoose.model("Collection", collectionSchema);

export default Collections;
