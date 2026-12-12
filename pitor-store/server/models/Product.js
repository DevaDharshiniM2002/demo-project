import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true, unique: true }, // public numeric id used in URLs
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, index: true },
    price: { type: Number, required: true, min: 0 },
    mrp: { type: Number, default: 0 },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviews: { type: Number, default: 0 },
    image: { type: String, required: true }, // emoji or image URL
    tint: { type: String, default: "#eef3ff" },
    bestSeller: { type: Boolean, default: false },
    description: { type: String, default: "" },
  },
  { timestamps: true, versionKey: false }
);

export default mongoose.model("Product", productSchema);
