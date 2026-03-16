export default function StoriesStrip({ items }) {
  return (
    <section className="stories-strip card">
      <div className="stories-row">
        {items.map((item) => (
          <button type="button" className="story-item" key={`${item.id}-${item.name}`}>
            <span className="story-ring">
              <span className="story-core">{item.name.slice(0, 1).toUpperCase()}</span>
            </span>
            <span className="story-name">{item.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
