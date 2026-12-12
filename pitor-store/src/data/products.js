export const categories = [
  { id: "electronics", name: "Electronics", icon: "📱" },
  { id: "fashion", name: "Fashion", icon: "🧥" },
  { id: "home", name: "Home & Living", icon: "🛋️" },
  { id: "beauty", name: "Beauty", icon: "🧴" },
  { id: "sports", name: "Sports", icon: "👟" },
  { id: "toys", name: "Toys & Games", icon: "🧸" },
  { id: "automotive", name: "Automotive", icon: "🚗" },
  { id: "books", name: "Books", icon: "📚" },
];

export const formatPrice = (n) => `₹${Number(n).toLocaleString("en-IN")}`;
export const discount = (price, mrp) => mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;
