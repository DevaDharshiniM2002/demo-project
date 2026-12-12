import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { request } from "../api.js";

export default function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError(""); setLoading(true);
    try {
      const data = await request("/auth/register", { method: "POST", body: JSON.stringify(form) });
      login(data);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container auth-page">
      <div className="auth-card card">
        <h1>Create account</h1>
        <p className="auth-sub">Join PITOR and start shopping</p>
        <form onSubmit={submit}>
          <label>Full name
            <input type="text" name="name" value={form.name} onChange={onChange} required />
          </label>
          <label>Email
            <input type="email" name="email" value={form.email} onChange={onChange} required />
          </label>
          <label>Password
            <input type="password" name="password" value={form.password} onChange={onChange} minLength={6} required />
          </label>
          {error && <p className="error" role="alert">{error}</p>}
          <button className="btn btn-block" type="submit" disabled={loading}>
            {loading ? "Creating account…" : "Create account"}
          </button>
        </form>
        <p className="auth-footer">Already have an account? <Link to="/login">Sign in</Link></p>
      </div>
    </div>
  );
}
