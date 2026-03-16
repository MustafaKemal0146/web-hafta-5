import { useMemo, useState } from "react";
import api from "../services/api";
import StatsCards from "../components/admin/StatsCards";
import SchemaMap from "../components/admin/SchemaMap";
import DataTables from "../components/admin/DataTables";
import ApiStatusCards from "../components/admin/ApiStatusCards";

const DEMO_PASSWORD = "admin123";

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [overview, setOverview] = useState({ stats: { users: 0, posts: 0, comments: 0, likes: 0 } });
  const [tables, setTables] = useState({ users: [], posts: [], comments: [], likes: [] });
  const [schema, setSchema] = useState({ models: [], relations: [] });
  const [apiStates, setApiStates] = useState([]);

  const apiItems = useMemo(
    () => [
      { method: "GET", path: "/api/health" },
      { method: "GET", path: "/api/admin/overview" },
      { method: "GET", path: "/api/admin/tables" },
      { method: "GET", path: "/api/admin/schema" }
    ],
    []
  );

  const loadAdminData = async () => {
    setLoading(true);
    setError("");
    const states = [];

    try {
      await api.get("/health");
      states.push({ method: "GET", path: "/api/health", ok: true });
    } catch (err) {
      states.push({ method: "GET", path: "/api/health", ok: false });
    }

    try {
      const res = await api.get("/admin/overview");
      setOverview(res.data);
      states.push({ method: "GET", path: "/api/admin/overview", ok: true });
    } catch (err) {
      states.push({ method: "GET", path: "/api/admin/overview", ok: false });
      setError("Admin verileri yuklenemedi");
    }

    try {
      const res = await api.get("/admin/tables");
      setTables(res.data.tables);
      states.push({ method: "GET", path: "/api/admin/tables", ok: true });
    } catch (err) {
      states.push({ method: "GET", path: "/api/admin/tables", ok: false });
    }

    try {
      const res = await api.get("/admin/schema");
      setSchema(res.data.schema);
      states.push({ method: "GET", path: "/api/admin/schema", ok: true });
    } catch (err) {
      states.push({ method: "GET", path: "/api/admin/schema", ok: false });
    }

    setApiStates(states);
    setLoading(false);
  };

  const handleUnlock = async (e) => {
    e.preventDefault();
    if (password !== DEMO_PASSWORD) {
      setError("Sifre yanlis");
      return;
    }
    setUnlocked(true);
    await loadAdminData();
  };

  if (!unlocked) {
    return (
      <section className="admin-lock card">
        <h2>Admin Panel Girisi</h2>
        <p className="muted">Demo sifre ile acilir (ders senaryosu).</p>
        <form onSubmit={handleUnlock}>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Admin sifresi"
          />
          <button type="submit">Panele Gir</button>
        </form>
        <p className="demo-pass">Demo sifre: {DEMO_PASSWORD}</p>
        {error && <p className="error">{error}</p>}
      </section>
    );
  }

  return (
    <section className="admin-page">
      <header className="card admin-hero">
        <h1>Admin Dashboard</h1>
        <p className="muted">Schema + tablo + API izleme + ozet metrikler.</p>
        <button onClick={loadAdminData} disabled={loading}>
          {loading ? "Yenileniyor..." : "Verileri Yenile"}
        </button>
        {error && <p className="error">{error}</p>}
      </header>

      <StatsCards stats={overview.stats} />
      <ApiStatusCards items={apiStates.length ? apiStates : apiItems.map((x) => ({ ...x, ok: false }))} />
      <SchemaMap schema={schema} />
      <DataTables tables={tables} />
    </section>
  );
}
