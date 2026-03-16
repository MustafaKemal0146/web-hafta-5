export default function SchemaMap({ schema }) {
  return (
    <section className="card admin-section">
      <div className="admin-section-head">
        <h3>Veritabani Semasi</h3>
        <span className="muted">PostgreSQL iliski gorunumu</span>
      </div>

      <div className="schema-grid">
        {schema.models.map((model) => (
          <article key={model.name} className="schema-card">
            <h4>{model.name}</h4>
            <ul>
              {model.fields.map((field) => (
                <li key={field}>{field}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="schema-relations">
        {schema.relations.map((relation) => (
          <div key={`${relation.from}-${relation.to}-${relation.type}`} className="relation-pill">
            <strong>{relation.from}</strong>
            <span>{relation.type}</span>
            <strong>{relation.to}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}
