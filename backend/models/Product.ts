import mongoose, { Schema } from "mongoose";

const productSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },

    sku: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    alias: {
      type: String,
      default: "",
      trim: true,
    },

    collection: { type: String, default: "", trim: true },
    collectionSlug: { type: String, default: "", trim: true, index: true },
    subcategory: { type: String, default: "", trim: true },
    subcategorySlug: { type: String, default: "", trim: true, index: true },

    features: [{ type: String }],

    stock: { type: Number, default: 0, min: 0 },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    compareAtPrice: {
      type: Number,
      default: null,
      min: 0,
    },

    description: {
      type: String,
      default: "",
    },

    assets: [{ type: String }],

    height: { type: String, default: "" },
    width: { type: String, default: "" },

    dimensions: {
      type: String,
      required: true,
      trim: true,
    },

    variants: [
      {
        name: { type: String, default: "" },
        values: [{ type: String }],
      },
    ],

    isLive: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    suppressReservedKeysWarning: true,
  },
);

const Products =
  mongoose.models.Product || mongoose.model("Product", productSchema);

export default Products;
