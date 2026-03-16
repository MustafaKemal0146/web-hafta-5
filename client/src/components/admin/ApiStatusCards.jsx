export default function ApiStatusCards({ items }) {
  return (
    <section className="card admin-section">
      <div className="admin-section-head">
        <h3>API Durumlari</h3>
        <span className="muted">Admin panelde kullanilan endpointler</span>
      </div>

      <div className="api-grid">
        {items.map((item) => (
          <article key={item.path} className="api-card">
            <div className="api-head">
              <span className={`status-dot ${item.ok ? "ok" : "bad"}`} />
              <strong>{item.method}</strong>
              <code>{item.path}</code>
            </div>
            <p className="muted">{item.ok ? "Baglanti basarili" : "Hata alindi"}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
