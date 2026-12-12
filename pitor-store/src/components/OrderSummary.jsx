import useCartDetails from "../context/useCartDetails.js";
import { formatPrice } from "../data/products.js";

export default function OrderSummary({ showItems = false }) {
  const { lines, subtotal, shipping, tax, total } = useCartDetails();
  return (
    <div>
      <h2>Order summary</h2>
      {showItems && (
        <ul className="summary-items">
          {lines.map((l) => (
            <li key={l.id}><span>{l.name} × {l.qty}</span><span>{formatPrice(l.price * l.qty)}</span></li>
          ))}
        </ul>
      )}
      <dl className="totals">
        <div><dt>Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
        <div><dt>Shipping</dt><dd>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd></div>
        <div><dt>Tax (8%)</dt><dd>{formatPrice(tax)}</dd></div>
        <div className="grand"><dt>Total</dt><dd>{formatPrice(total)}</dd></div>
      </dl>
    </div>
  );
}
