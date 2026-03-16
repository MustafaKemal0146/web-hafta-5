import { useState } from "react";
import api from "../services/api";

export default function CommentSection({ post, currentUser, onUpdate, commentsOpen }) {
  const [comment, setComment] = useState("");
  const [sending, setSending] = useState(false);

  const handleComment = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;

    try {
      setSending(true);
      await api.post(`/posts/${post.id}/comments`, { text: comment.trim() });
      setComment("");
      onUpdate();
    } finally {
      setSending(false);
    }
  };

  return (
    <div className={`comments-section ${commentsOpen ? "open" : "collapsed"}`}>
      <h4 className="comment-title">Yorumlar</h4>

      {!commentsOpen ? (
        <p className="muted">Yorumlari gormek ve yazmak icin yorum butonuna tikla.</p>
      ) : post.comments.length > 0 ? (
        post.comments.map((c) => (
          <div key={c.id} className="comment">
            <strong>{c.author.name}:</strong> {c.text}
          </div>
        ))
      ) : (
        <p className="muted">Henuz yorum yok. Ilk yorumu sen yaz.</p>
      )}

      {commentsOpen && currentUser ? (
        <form onSubmit={handleComment} className="comment-form">
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Yorumunu buraya yaz..."
            rows={2}
          />
          <button type="submit" disabled={sending || !comment.trim()}>
            {sending ? "Gonderiliyor..." : "Yorum Gonder"}
          </button>
        </form>
      ) : commentsOpen ? (
        <div className="comment-locked">
          <textarea rows={2} placeholder="Yorum yazmak icin giris yapmalisin" disabled />
          <button type="button" disabled>
            Once Giris Yap
          </button>
        </div>
      ) : null}
      {commentsOpen && post.comments.length > 3 && (
        <p className="muted">Toplam {post.comments.length} yorum listeleniyor.</p>
      )}
    </div>
  );
}
