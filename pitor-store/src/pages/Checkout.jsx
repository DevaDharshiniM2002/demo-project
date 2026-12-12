import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import useCartDetails from "../context/useCartDetails.js";
import { formatPrice } from "../data/products.js";
import { createOrder } from "../api.js";
import OrderSummary from "../components/OrderSummary.jsx";

const empty = { name: "", email: "", phone: "", address: "", city: "", zip: "", payment: "cod" };

function validate(f) {
  const e = {};
  if (f.name.trim().length < 2) e.name = "Enter your full name.";
  if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Enter a valid email address.";
  if (!/^[0-9+\-\s]{7,15}$/.test(f.phone)) e.phone = "Enter a valid phone number.";
  if (f.address.trim().length < 5) e.address = "Enter your street address.";
  if (!f.city.trim()) e.city = "Enter your city.";
  if (!/^[A-Za-z0-9\s-]{4,10}$/.test(f.zip)) e.zip = "Enter a valid postal code.";
  return e;
}

function Field({ label, name, form, errors, onChange, type = "text", full }) {
  return (
    <label className={full ? "full" : ""}>
      {label}
      <input type={type} name={name} value={form[name]} onChange={onChange} aria-invalid={!!errors[name]} />
      {errors[name] && <span className="error">{errors[name]}</span>}
    </label>
  );
}

export default function Checkout() {
  const { clearCart } = useCart();
  const { lines } = useCartDetails();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [order, setOrder] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    setServerError("");
    if (Object.keys(found).length) return;
    setSubmitting(true);
    try {
      const { name, email, phone, address, city, zip, payment } = form;
      const saved = await createOrder({
        customer: { name, email, phone, address, city, zip },
        payment,
        items: lines.map((l) => ({ productId: l.id, qty: l.qty })),
      });
      setOrder(saved);
      clearCart();
    } catch (err) {
      if (err.fieldErrors) setErrors(err.fieldErrors);
      setServerError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (order)
    return (
      <div className="container empty">
        <h1>Order placed 🎉</h1>
        <p>Thanks, {order.customer.name.split(" ")[0]}! Your order <strong>{order.orderNumber}</strong> for {formatPrice(order.total)} is confirmed. A receipt will be sent to {order.customer.email}.</p>
        <Link className="btn" to="/products">Continue shopping</Link>
      </div>
    );

  if (lines.length === 0)
    return (
      <div className="container empty">
        <h1>Nothing to check out</h1>
        <p>Your cart is empty.</p>
        <Link className="btn" to="/products">Browse products</Link>
      </div>
    );

  const props = { form, errors, onChange };
  return (
    <div className="container">
      <h1>Checkout</h1>
      <form className="two-col" onSubmit={submit} noValidate>
        <div className="card form-grid">
          <h2 className="full">Customer details</h2>
          <Field label="Full name" name="name" {...props} />
          <Field label="Email" name="email" type="email" {...props} />
          <Field label="Phone" name="phone" type="tel" {...props} />
          <Field label="Street address" name="address" full {...props} />
          <Field label="City" name="city" {...props} />
          <Field label="Postal code" name="zip" {...props} />
          <label className="full">Payment method
            <select name="payment" value={form.payment} onChange={onChange}>
              <option value="cod">Cash on delivery</option>
              <option value="card">Credit / debit card (demo)</option>
            </select>
          </label>
        </div>
        <aside className="card summary">
          <OrderSummary showItems />
          {serverError && <p className="error" role="alert">{serverError}</p>}
          <button className="btn btn-block" type="submit" disabled={submitting}>{submitting ? "Placing order…" : "Place order"}</button>
          <Link to="/cart" className="center-link">Edit cart</Link>
        </aside>
      </form>
    </div>
  );
}
