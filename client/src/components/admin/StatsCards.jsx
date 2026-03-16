export default function StatsCards({ stats }) {
  const cards = [
    { label: "Toplam Kullanici", value: stats.users },
    { label: "Toplam Gonderi", value: stats.posts },
    { label: "Toplam Yorum", value: stats.comments },
    { label: "Toplam Begeni", value: stats.likes }
  ];

  return (
    <section className="admin-grid admin-stats">
      {cards.map((card) => (
        <article key={card.label} className="card stat-card">
          <p className="muted">{card.label}</p>
          <h3>{card.value}</h3>
        </article>
      ))}
    </section>
  );
}
