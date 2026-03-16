function GenericTable({ title, columns, rows }) {
  return (
    <article className="card table-card">
      <div className="admin-section-head">
        <h4>{title}</h4>
        <span className="muted">{rows.length} kayit</span>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col}>{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length > 0 ? (
              rows.map((row, idx) => (
                <tr key={idx}>
                  {columns.map((col) => (
                    <td key={`${idx}-${col}`}>{String(row[col] ?? "-")}</td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length}>Kayit yok</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </article>
  );
}

export default function DataTables({ tables }) {
  return (
    <section className="admin-grid table-grid">
      <GenericTable
        title="users"
        columns={["id", "name", "email", "role", "createdAt"]}
        rows={tables.users}
      />
      <GenericTable
        title="posts"
        columns={["id", "content", "author", "createdAt"]}
        rows={tables.posts}
      />
      <GenericTable
        title="comments"
        columns={["id", "text", "author", "postId", "createdAt"]}
        rows={tables.comments}
      />
      <GenericTable title="likes" columns={["id", "userId", "postId"]} rows={tables.likes} />
    </section>
  );
}
