import { useState } from "react";
import api from "../services/api";

export default function NewPost({ onPost }) {
  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    try {
      setLoading(true);
      const res = await api.post("/posts", {
        content: content.trim(),
        imageUrl: imageUrl.trim() || null
      });
      onPost(res.data.post);
      setContent("");
      setImageUrl("");
      setStatus("Paylasim basariyla eklendi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card new-post">
      <div className="new-post-head">
        <h3>Yeni Gonderi Olustur</h3>
        <span className="muted">Maksimum 500 karakter</span>
      </div>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Bugun ne paylasmak istersin?"
        maxLength={500}
        rows={3}
      />
      <input
        value={imageUrl}
        onChange={(e) => setImageUrl(e.target.value)}
        placeholder="Gorsel URL (opsiyonel)"
      />
      {imageUrl.trim() && (
        <div className="new-post-preview">
          <img src={imageUrl} alt="Onizleme" onError={() => setStatus("Gorsel URL gecersiz olabilir.")} />
        </div>
      )}
      <div className="new-post-footer">
        <span className="counter-pill">{content.length}/500</span>
        <button type="submit" disabled={loading || !content.trim()}>
          {loading ? "Paylasiliyor..." : "Paylas"}
        </button>
      </div>
      {status && <p className="success">{status}</p>}
    </form>
  );
}
