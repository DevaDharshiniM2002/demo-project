import { Router } from "express";
import Order from "../models/Order.js";
import Product from "../models/Product.js";

const router = Router();
const SHIPPING_THRESHOLD = 499;
const SHIPPING_FEE = 40;
const TAX_RATE = 0.18;
const round = (n) => Math.round(n * 100) / 100;

function validateCustomer(c = {}) {
  const e = {};
  if (String(c.name || "").trim().length < 2) e.name = "Enter your full name.";
  if (!/^\S+@\S+\.\S+$/.test(c.email || "")) e.email = "Enter a valid email address.";
  if (!/^[0-9+\-\s]{7,15}$/.test(c.phone || "")) e.phone = "Enter a valid phone number.";
  if (String(c.address || "").trim().length < 5) e.address = "Enter your street address.";
  if (!String(c.city || "").trim()) e.city = "Enter your city.";
  if (!/^[A-Za-z0-9\s-]{4,10}$/.test(c.zip || "")) e.zip = "Enter a valid postal code.";
  return e;
}

// POST /api/orders  body: { customer, payment, items: [{ productId, qty }] }
// Prices are always re-read from the database; the client's prices are never trusted.
router.post("/", async (req, res, next) => {
  try {
    const { customer, payment = "cod", items } = req.body;
    const errors = validateCustomer(customer);
    if (Object.keys(errors).length) return res.status(400).json({ message: "Please check your details.", errors });
    if (!Array.isArray(items) || items.length === 0) return res.status(400).json({ message: "Your cart is empty." });
    if (!["cod", "card"].includes(payment)) return res.status(400).json({ message: "Invalid payment method." });

    const ids = items.map((i) => Number(i.productId));
    const found = await Product.find({ id: { $in: ids } }).lean();
    const byId = new Map(found.map((p) => [p.id, p]));

    const lines = [];
    for (const i of items) {
      const p = byId.get(Number(i.productId));
      const qty = Math.floor(Number(i.qty));
      if (!p) return res.status(400).json({ message: `Product ${i.productId} no longer exists.` });
      if (!(qty >= 1 && qty <= 99)) return res.status(400).json({ message: "Invalid quantity." });
      lines.push({ productId: p.id, name: p.name, price: p.price, qty });
    }

    const subtotal = round(lines.reduce((s, l) => s + l.price * l.qty, 0));
    const shipping = subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
    const tax = round(subtotal * TAX_RATE);
    const total = round(subtotal + shipping + tax);

    const order = await Order.create({
      orderNumber: `PTR-${Date.now().toString().slice(-6)}${Math.floor(Math.random() * 90 + 10)}`,
      customer: Object.fromEntries(["name", "email", "phone", "address", "city", "zip"].map((k) => [k, String(customer[k]).trim()])),
      payment,
      items: lines,
      subtotal, shipping, tax, total,
    });
    res.status(201).json(order);
  } catch (err) {
    next(err);
  }
});

// GET /api/orders/:orderNumber
router.get("/:orderNumber", async (req, res, next) => {
  try {
    const order = await Order.findOne({ orderNumber: req.params.orderNumber }).lean();
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json(order);
  } catch (err) {
    next(err);
  }
});

export default router;
