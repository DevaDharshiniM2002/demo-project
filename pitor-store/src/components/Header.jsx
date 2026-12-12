import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Header() {
  const { count } = useCart();
  const { user, logout } = useAuth();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const search = (e) => {
    e.preventDefault();
    navigate(q.trim() ? `/products?q=${encodeURIComponent(q.trim())}` : "/products");
    setOpen(false);
  };

  return (
    <header className="header">
      <div className="container header-top">
        <button className="icon-btn menu-btn" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu" aria-expanded={open}>☰</button>
        <Link to="/" className="logo"><span className="logo-buy">Buy</span><span className="logo-it">It</span></Link>
        <form className="search" onSubmit={search} role="search">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search for products..." aria-label="Search products" />
          <button type="submit" aria-label="Search">🔍</button>
        </form>
        <div className="header-actions">
          {user ? (
            <div className="user-menu">
              <span className="user-name">👤 {user.name.split(" ")[0]}</span>
              <button className="btn btn-sm btn-outline" onClick={logout}>Logout</button>
            </div>
          ) : (
            <Link to="/login" className="btn btn-sm btn-outline">Sign in</Link>
          )}
          <Link to="/cart" className="cart-link" aria-label={`Cart, ${count} items`}>
            <span aria-hidden="true">🛒</span>
            <span className="cart-text">Cart</span>
            {count > 0 && <span className="badge">{count}</span>}
          </Link>
        </div>
      </div>
      <nav className={`nav ${open ? "open" : ""}`}>
        <div className="container nav-inner" onClick={() => setOpen(false)}>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/products" end>Shop</NavLink>
          <NavLink to="/products?sort=price-asc">Deals</NavLink>
          <NavLink to="/products?sort=newest">New Arrivals</NavLink>
          <NavLink to="/products?sort=rating">Best Sellers</NavLink>
          <NavLink to="/cart">Cart</NavLink>
          {user && <NavLink to="/checkout">Checkout</NavLink>}
        </div>
      </nav>
    </header>
  );
}
