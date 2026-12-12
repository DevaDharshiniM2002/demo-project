import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { formatPrice, discount } from "../data/products.js";
import Stars from "./Stars.jsx";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const off = discount(product.price, product.mrp);

  return (
    <article className="product-card card">
      <Link to={`/products/${product.id}`} className="product-link">
        <div className="pcard-img">
          <img src={product.image} alt={product.name} loading="lazy" />
          {off > 0 && <span className="discount-badge">{off}% off</span>}
        </div>
        <div className="pcard-body">
          <h3>{product.name}</h3>
          <Stars rating={product.rating} reviews={product.reviews} />
          <div className="pcard-price">
            <strong>{formatPrice(product.price)}</strong>
            {product.mrp > product.price && (
              <span className="mrp">{formatPrice(product.mrp)}</span>
            )}
            {off > 0 && <span className="off-text">{off}% off</span>}
          </div>
        </div>
      </Link>
      <button className="btn btn-add" onClick={() => addToCart(product)} aria-label={`Add ${product.name} to cart`}>
        ADD TO CART
      </button>
    </article>
  );
}
