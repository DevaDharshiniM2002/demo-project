import { Router } from "express";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = Router();
const SECRET = process.env.JWT_SECRET || "pitor_secret_key";
const token = (id) => jwt.sign({ id }, SECRET, { expiresIn: "7d" });

// POST /api/auth/register
router.post("/register", async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: "All fields are required." });
    if (password.length < 6) return res.status(400).json({ message: "Password must be at least 6 characters." });
    if (await User.findOne({ email })) return res.status(400).json({ message: "Email already registered." });
    const user = await User.create({ name, email, password });
    res.status(201).json({ token: token(user._id), name: user.name, email: user.email });
  } catch (err) { next(err); }
});

// POST /api/auth/login
router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password)))
      return res.status(401).json({ message: "Invalid email or password." });
    res.json({ token: token(user._id), name: user.name, email: user.email });
  } catch (err) { next(err); }
});

export default router;
