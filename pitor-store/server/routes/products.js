import { Router } from "express";
import Product from "../models/Product.js";

const router = Router();
const SORTS = {
  featured: { id: 1 },
  newest: { id: -1 },
  "price-asc": { price: 1, id: 1 },
  "price-desc": { price: -1, id: 1 },
  rating: { rating: -1, id: 1 },
};
const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// GET /api/products?q=&category=&max=&rating=&bestSeller=&sort=&page=&limit=
router.get("/", async (req, res, next) => {
  try {
    const { q, category, max, rating, bestSeller, sort = "featured" } = req.query;
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(req.query.limit) || 8));

    const filter = {};
    if (q?.trim()) {
      const rx = new RegExp(escapeRegex(q.trim()), "i");
      filter.$or = [{ name: rx }, { description: rx }];
    }
    if (category) filter.category = category;
    if (max) filter.price = { $lte: Number(max) };
    if (rating) filter.rating = { $gte: Number(rating) };
    if (bestSeller === "true") filter.bestSeller = true;

    const [products, total] = await Promise.all([
      Product.find(filter).sort(SORTS[sort] || SORTS.featured).skip((page - 1) * limit).limit(limit).lean(),
      Product.countDocuments(filter),
    ]);
    res.json({ products, total, page, totalPages: Math.max(1, Math.ceil(total / limit)) });
  } catch (err) {
    next(err);
  }
});

// GET /api/products/:id
router.get("/:id", async (req, res, next) => {
  try {
    const product = await Product.findOne({ id: Number(req.params.id) }).lean();
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    next(err);
  }
});

export default router;
