import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import useCartDetails, { SHIPPING_THRESHOLD } from "../context/useCartDetails.js";
import { formatPrice } from "../data/products.js";
import ProductImage from "../components/ProductImage.jsx";
import QuantityControl from "../components/QuantityControl.jsx";
import OrderSummary from "../components/OrderSummary.jsx";

export default function Cart() {
  const { setQty, removeItem, clearCart } = useCart();
  const { lines, subtotal } = useCartDetails();

  if (lines.length === 0)
    return (
      <div className="container empty">
        <h1>Your cart is empty</h1>
        <p>Add something you like and it will show up here.</p>
        <Link className="btn" to="/products">Start shopping</Link>
      </div>
    );

  return (
    <div className="container">
      <h1>Shopping cart</h1>
      <div className="two-col">
        <div className="card cart-list">
          {lines.map((l) => (
            <div className="cart-row" key={l.id}>
              <Link to={`/products/${l.id}`}><ProductImage product={l} size="sm" /></Link>
              <div className="cart-name">
                <Link to={`/products/${l.id}`}>{l.name}</Link>
                <small>{formatPrice(l.price)} each</small>
              </div>
              <QuantityControl value={l.qty} onChange={(n) => setQty(l.id, n)} />
              <strong className="line-total">{formatPrice(l.price * l.qty)}</strong>
              <button className="link-btn" onClick={() => removeItem(l.id)} aria-label={`Remove ${l.name}`}>Remove</button>
            </div>
          ))}
          <button className="link-btn danger" onClick={clearCart}>Clear cart</button>
        </div>
        <aside className="card summary">
          <OrderSummary />
          {subtotal < SHIPPING_THRESHOLD && (
            <p className="notice">Add {formatPrice(SHIPPING_THRESHOLD - subtotal)} more for free shipping.</p>
          )}
          <Link to="/checkout" className="btn btn-block">Proceed to checkout</Link>
          <Link to="/products" className="center-link">Continue shopping</Link>
        </aside>
      </div>
    </div>
  );
}
