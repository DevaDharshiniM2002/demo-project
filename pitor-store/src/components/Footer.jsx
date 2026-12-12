import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <strong><span style={{color:'#ffe500'}}>Buy</span>It</strong>
        <span>© {new Date().getFullYear()} PITOR Online Shopping Pvt. Ltd. All rights reserved.</span>
        <div style={{ display: "flex", gap: 20 }}>
          <Link to="/products">Shop</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/products?sort=rating">Best Sellers</Link>
        </div>
      </div>
    </footer>
  );
}
