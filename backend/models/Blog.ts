import mongoose, { Schema } from "mongoose";

const blogSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, sparse: true, trim: true },
    status: {
      type: String,
      enum: ["Draft", "Scheduled", "Published"],
      default: "Draft",
    },
    author: { type: String, default: "Safco", trim: true },
    excerpt: { type: String, default: "" },
    content: { type: String, default: "" },
    seoTitle: { type: String, default: "" },
    seoDescription: { type: String, default: "" },
    image: { type: String },
  },
  { timestamps: true }
);

const Blogs = mongoose.models.Blog || mongoose.model("Blog", blogSchema);

export default Blogs;

