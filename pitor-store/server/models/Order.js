import mongoose from "mongoose";

const itemSchema = new mongoose.Schema(
  { productId: Number, name: String, price: Number, qty: { type: Number, min: 1 } },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    orderNumber: { type: String, required: true, unique: true },
    customer: {
      name: String, email: String, phone: String, address: String, city: String, zip: String,
    },
    payment: { type: String, enum: ["cod", "card"], default: "cod" },
    items: [itemSchema],
    subtotal: Number,
    shipping: Number,
    tax: Number,
    total: Number,
    status: { type: String, enum: ["placed", "shipped", "delivered", "cancelled"], default: "placed" },
  },
  { timestamps: true, versionKey: false }
);

export default mongoose.model("Order", orderSchema);
