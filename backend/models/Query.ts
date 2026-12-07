import mongoose, { Schema } from "mongoose";

const querySchema = new Schema(
  {
    company: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    timeline: { type: String, default: "" },
    priority: {
      type: String,
      enum: ["New", "Low", "Medium", "High"],
      default: "New",
    },
    contacted: { type: Boolean, default: null },
    name: { type: String, default: "", trim: true },
    email: { type: String, default: "", trim: true },
    phone: { type: String, default: "", trim: true },
  },
  { timestamps: true }
);

const Queries = mongoose.models.Query || mongoose.model("Query", querySchema);

export default Queries;
