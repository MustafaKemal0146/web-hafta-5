import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import NewPost from "../components/NewPost";
import PostCard from "../components/PostCard";
import StoriesStrip from "../components/StoriesStrip";

export default function FeedPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [visibleCount, setVisibleCount] = useState(4);
  const { user } = useAuth();

  const fetchPosts = async () => {
    try {
      const res = await api.get("/posts");
      setPosts(res.data.posts);
      setError("");
    } catch (err) {
      setError("Feed yuklenemedi");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleNewPost = (newPost) => {
    setPosts((prev) => [newPost, ...prev]);
  };

  if (loading) return <p className="page-state">Yukleniyor...</p>;

  const totalLikes = posts.reduce((sum, post) => sum + (post._count?.likes || 0), 0);
  const totalComments = posts.reduce((sum, post) => sum + (post._count?.comments || 0), 0);
  const visiblePosts = posts.slice(0, visibleCount);
  const hasMore = visibleCount < posts.length;
  const storyUsers = [
    ...(user ? [{ id: `me-${user.id}`, name: "Sen", isOwner: true }] : []),
    ...posts
      .map((post) => post.author)
      .filter((author, index, arr) => arr.findIndex((x) => x.id === author.id) === index)
      .slice(0, 8)
      .map((author) => ({ id: author.id, name: author.name }))
  ];

  return (
    <section className="feed-page">
      <section className="hero card">
        <div>
          <p className="eyebrow">Ders Projesi - Full Stack</p>
          <h1>MiniSosyal Akis</h1>
          <p className="muted">
            Gercek zamanli feed deneyimi: gonderi olustur, yorum yap, begeni ver.
          </p>
        </div>
        <div className="hero-stats">
          <div>
            <strong>{posts.length}</strong>
            <span>Gonderi</span>
          </div>
          <div>
            <strong>{totalLikes}</strong>
            <span>Begeni</span>
          </div>
          <div>
            <strong>{totalComments}</strong>
            <span>Yorum</span>
          </div>
        </div>
      </section>

      <StoriesStrip items={storyUsers.length ? storyUsers : [{ id: "empty", name: "MiniSosyal" }]} />

      {error && <p className="error">{error}</p>}
      {user ? (
        <NewPost onPost={handleNewPost} />
      ) : (
        <section className="card guest-note">
          <p>Gonderi paylasmak ve etkilesime girmek icin giris yapmalisin.</p>
        </section>
      )}

      <div className="post-list">
        {visiblePosts.map((post) => (
          <PostCard key={post.id} post={post} currentUser={user} onUpdate={fetchPosts} />
        ))}
      </div>

      {hasMore && (
        <button className="load-more-btn" type="button" onClick={() => setVisibleCount((prev) => prev + 4)}>
          Daha Fazla Gonderi Goster
        </button>
      )}
    </section>
  );
}
