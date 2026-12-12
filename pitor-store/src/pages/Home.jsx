import { Link } from "react-router-dom";
import { categories } from "../data/products.js";
import useApi from "../hooks/useApi.js";
import ProductCard from "../components/ProductCard.jsx";
import Status from "../components/Status.jsx";

const perks = [
  ["🚚", "Free Delivery", "On orders above ₹499"],
  ["🔒", "Secure Payments", "100% protected"],
  ["↩️", "Easy Returns", "10-day return policy"],
  ["🎧", "24/7 Support", "Always here to help"],
];

export default function Home() {
  const { data, loading, error } = useApi("/products?bestSeller=true&limit=10");
  const { data: electronics } = useApi("/products?category=electronics&limit=5");
  const { data: fashion } = useApi("/products?category=fashion&limit=5");

  return (
    <div>
      <section className="hero">
        <div className="hero-text">
          <p className="hero-kicker">India's #1 Online Store</p>
          <h1>Discover. Shop. Save.</h1>
          <p>Best prices on electronics, fashion, home & more. Fast delivery across India.</p>
          <Link to="/products" className="btn">Shop Now →</Link>
        </div>
        <div className="hero-art" aria-hidden="true">🛍️</div>
      </section>

      <ul className="perks">
        {perks.map(([icon, title, sub]) => (
          <li key={title}>
            <span aria-hidden="true">{icon}</span>
            <div><strong>{title}</strong><small>{sub}</small></div>
          </li>
        ))}
      </ul>

      <div className="container">
        <div className="cat-section card" style={{ marginTop: 12 }}>
          <div className="section-head">
            <h2>Shop by Category</h2>
            <Link to="/products">View All</Link>
          </div>
          <div className="cat-grid">
            {categories.map((c) => (
              <Link key={c.id} to={`/products?category=${c.id}`} className="cat-card">
                <span aria-hidden="true">{c.icon}</span>
                {c.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="grid-section" style={{ marginTop: 12 }}>
          <div className="section-head">
            <h2>🔥 Best Sellers</h2>
            <Link to="/products?sort=rating">VIEW ALL</Link>
          </div>
          <Status loading={loading} error={error} />
          <div className="grid" style={{ borderTop: "1px solid #e0e0e0" }}>
            {data?.products.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>

        <div className="grid-section" style={{ marginTop: 12 }}>
          <div className="section-head">
            <h2>📱 Electronics</h2>
            <Link to="/products?category=electronics">VIEW ALL</Link>
          </div>
          <div className="grid" style={{ borderTop: "1px solid #e0e0e0" }}>
            {electronics?.products.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>

        <div className="grid-section" style={{ marginTop: 12 }}>
          <div className="section-head">
            <h2>🧥 Fashion</h2>
            <Link to="/products?category=fashion">VIEW ALL</Link>
          </div>
          <div className="grid" style={{ borderTop: "1px solid #e0e0e0" }}>
            {fashion?.products.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
