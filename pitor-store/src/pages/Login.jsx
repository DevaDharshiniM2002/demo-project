import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { request } from "../api.js";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/";
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError(""); setLoading(true);
    try {
      const data = await request("/auth/login", { method: "POST", body: JSON.stringify(form) });
      login(data);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container auth-page">
      <div className="auth-card card">
        <h1>Welcome back</h1>
        <p className="auth-sub">Sign in to your PITOR account</p>
        <form onSubmit={submit}>
          <label>Email
            <input type="email" name="email" value={form.email} onChange={onChange} required />
          </label>
          <label>Password
            <input type="password" name="password" value={form.password} onChange={onChange} required />
          </label>
          {error && <p className="error" role="alert">{error}</p>}
          <button className="btn btn-block" type="submit" disabled={loading}>
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>
        <p className="auth-footer">Don't have an account? <Link to="/register">Create one</Link></p>
      </div>
    </div>
  );
}
