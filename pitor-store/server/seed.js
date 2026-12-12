import "dotenv/config";
import mongoose from "mongoose";
import Product from "./models/Product.js";
import { products } from "./data/products.js";

await mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/pitor-store");
await Product.deleteMany({});
await Product.insertMany(products);
console.log(`Seeded ${products.length} products`);
await mongoose.disconnect();
