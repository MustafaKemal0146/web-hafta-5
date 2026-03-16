import { useState } from "react";
import api from "../services/api";
import CommentSection from "./CommentSection";

export default function PostCard({ post, currentUser, onUpdate }) {
  const [likeLoading, setLikeLoading] = useState(false);
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [shareText, setShareText] = useState("");

  const isLiked = currentUser && post.likes.some((like) => like.userId === currentUser.id);

  const handleLike = async () => {
    try {
      setLikeLoading(true);
      await api.post(`/posts/${post.id}/like`);
      onUpdate();
    } finally {
      setLikeLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Gonderiyi silmek istedigine emin misin?")) return;
    await api.delete(`/posts/${post.id}`);
    onUpdate();
  };

  const handleShare = async () => {
    const postUrl = `${window.location.origin}/#post-${post.id}`;
    try {
      await navigator.clipboard.writeText(postUrl);
      setShareText("Baglanti kopyalandi");
      setTimeout(() => setShareText(""), 1500);
    } catch (error) {
      setShareText("Kopyalanamadi");
      setTimeout(() => setShareText(""), 1500);
    }
  };

  return (
    <article className="card post-card" id={`post-${post.id}`}>
      <div className="post-header">
        <div className="post-author">
          <div className="avatar-dot" />
          <div>
            <strong>{post.author.name}</strong>
            <div className="muted">{new Date(post.createdAt).toLocaleString("tr-TR")}</div>
          </div>
        </div>
        {currentUser?.id === post.authorId && (
          <button className="danger-btn" onClick={handleDelete}>
            Sil
          </button>
        )}
      </div>

      <p className="post-content">{post.content}</p>
      {post.imageUrl && <img src={post.imageUrl} alt="Post" className="post-image" />}

      <div className="engagement-row">
        <button className="engage-btn" onClick={handleLike} disabled={!currentUser || likeLoading}>
          <span>{isLiked ? "♥" : "♡"}</span>
          <small>{post._count.likes}</small>
        </button>
        <button className="engage-btn" type="button" onClick={() => setCommentsOpen((prev) => !prev)}>
          <span>💬</span>
          <small>{post._count.comments}</small>
        </button>
        <button className="engage-btn" type="button" onClick={handleShare}>
          <span>↗</span>
          <small>Paylas</small>
        </button>
        <span className="comment-count-pill">Yorumlar: {post._count.comments}</span>
      </div>
      {shareText && <p className="muted share-note">{shareText}</p>}

      <CommentSection
        post={post}
        currentUser={currentUser}
        onUpdate={onUpdate}
        commentsOpen={commentsOpen}
      />
    </article>
  );
}
