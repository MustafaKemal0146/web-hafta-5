import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await login(form);
      navigate("/profile");
    } catch (err) {
      setError(err.response?.data?.error || "Giris basarisiz");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-page card">
      <h2>Giris Yap</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={onSubmit}>
        <input name="email" value={form.email} onChange={onChange} type="email" placeholder="Email" required />
        <input
          name="password"
          value={form.password}
          onChange={onChange}
          type="password"
          placeholder="Sifre"
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Giris yapiliyor..." : "Giris"}
        </button>
      </form>
      <p>
        Hesabin yok mu? <Link to="/register">Kayit ol</Link>
      </p>
    </section>
  );
}
