import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { categories, formatPrice, discount } from "../data/products.js";
import useApi from "../hooks/useApi.js";
import Status from "../components/Status.jsx";
import { useCart } from "../context/CartContext.jsx";
import ProductImage from "../components/ProductImage.jsx";
import ProductCard from "../components/ProductCard.jsx";
import QuantityControl from "../components/QuantityControl.jsx";
import Stars from "../components/Stars.jsx";

export default function ProductDetails() {
  const { id } = useParams();
  const { data: product, loading, error } = useApi(`/products/${id}`);
  const { data: relatedData } = useApi(product ? `/products?category=${product.category}&limit=5` : null);
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [view, setView] = useState(0);

  if (loading || error)
    return (
      <div className="container" style={{ paddingTop: 24 }}>
        <Status loading={loading} error={error} />
        {error && <Link className="btn" to="/products">Browse products</Link>}
      </div>
    );

  if (!product)
    return (
      <div className="container empty">
        <h1>Product not found</h1>
        <Link className="btn" to="/products">Browse products</Link>
      </div>
    );

  const category = categories.find((c) => c.id === product.category);
  const related = (relatedData?.products ?? []).filter((p) => p.id !== product.id).slice(0, 4);
  const off = discount(product.price, product.mrp);

  const add = () => {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="container" style={{ paddingTop: 8 }}>
      <p className="crumbs">
        <Link to="/">Home</Link> /&nbsp;
        <Link to={`/products?category=${product.category}`}>{category?.name}</Link> /&nbsp;
        {product.name}
      </p>

      <div className="details">
        <div className="gallery">
          <ProductImage product={product} size="lg" />
          <div className="thumbs">
            {[0, 1, 2].map((i) => (
              <button key={i} className={i === view ? "active" : ""} onClick={() => setView(i)} aria-label={`View ${i + 1}`}>
                <ProductImage product={product} size="sm" />
              </button>
            ))}
          </div>
        </div>

        <div className="info">
          <h1>{product.name}</h1>
          <Stars rating={product.rating} reviews={product.reviews} />

          <div style={{ marginTop: 12 }}>
            <p className="price">{formatPrice(product.price)}</p>
            {product.mrp > product.price && (
              <div className="price-mrp">
                <span className="mrp">M.R.P: {formatPrice(product.mrp)}</span>
                <span className="off-text">({off}% off)</span>
              </div>
            )}
          </div>

          <p style={{ marginTop: 16, color: "#424242", fontSize: ".92rem", lineHeight: 1.7 }}>{product.description}</p>

          <ul className="meta" style={{ marginTop: 12 }}>
            <li>Category: {category?.name}</li>
            <li>Free delivery on orders above ₹499</li>
            <li>10-day return policy</li>
          </ul>

          <div className="buy">
            <QuantityControl value={qty} onChange={setQty} />
            <button className="btn" onClick={add}>{added ? "✓ Added" : "ADD TO CART"}</button>
            <button className="btn btn-buy" onClick={() => { addToCart(product, qty); navigate("/checkout"); }}>BUY NOW</button>
          </div>
          <p className="notice" role="status" style={{ marginTop: 10 }}>{added && "Item added to your cart!"}</p>
        </div>
      </div>

      {related.length > 0 && (
        <div className="grid-section" style={{ marginTop: 16 }}>
          <div className="section-head">
            <h2>Related Products</h2>
            <Link to={`/products?category=${product.category}`}>VIEW ALL</Link>
          </div>
          <div className="grid grid-4" style={{ borderTop: "1px solid #e0e0e0" }}>
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  );
}
