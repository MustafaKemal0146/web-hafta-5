import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    bio: "",
    avatarUrl: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await register(form);
      navigate("/profile");
    } catch (err) {
      setError(err.response?.data?.error || "Kayit basarisiz");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-page card">
      <h2>Kayit Ol</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={onSubmit}>
        <input name="name" value={form.name} onChange={onChange} placeholder="Ad Soyad" required />
        <input name="email" value={form.email} onChange={onChange} type="email" placeholder="Email" required />
        <input
          name="password"
          value={form.password}
          onChange={onChange}
          type="password"
          placeholder="Sifre"
          minLength={6}
          required
        />
        <input name="avatarUrl" value={form.avatarUrl} onChange={onChange} placeholder="Avatar URL (opsiyonel)" />
        <textarea name="bio" value={form.bio} onChange={onChange} placeholder="Bio (opsiyonel)" rows={3} />
        <button type="submit" disabled={loading}>
          {loading ? "Kayit olusturuluyor..." : "Kayit Ol"}
        </button>
      </form>
      <p>
        Hesabin var mi? <Link to="/login">Giris yap</Link>
      </p>
    </section>
  );
}
