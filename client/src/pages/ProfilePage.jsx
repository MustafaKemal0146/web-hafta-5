import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import PostCard from "../components/PostCard";

export default function ProfilePage() {
  const { user, updateProfile, fetchMe } = useAuth();
  const [form, setForm] = useState({ name: "", bio: "", avatarUrl: "" });
  const [posts, setPosts] = useState([]);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || "",
        bio: user.bio || "",
        avatarUrl: user.avatarUrl || ""
      });
    }
  }, [user]);

  const fetchMyPosts = async () => {
    const res = await api.get("/posts/me");
    setPosts(res.data.posts);
  };

  useEffect(() => {
    fetchMyPosts();
  }, []);

  const onChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      await updateProfile(form);
      await fetchMe();
      setMessage("Profil guncellendi");
    } finally {
      setSaving(false);
    }
  };

  if (!user) return null;

  return (
    <section className="profile-page">
      <article className="card">
        <h2>Profilim</h2>
        {message && <p className="success">{message}</p>}
        <form onSubmit={onSubmit}>
          <input name="name" value={form.name} onChange={onChange} placeholder="Ad Soyad" />
          <input name="avatarUrl" value={form.avatarUrl} onChange={onChange} placeholder="Avatar URL" />
          <textarea name="bio" value={form.bio} onChange={onChange} rows={3} placeholder="Bio" />
          <button disabled={saving}>{saving ? "Kaydediliyor..." : "Kaydet"}</button>
        </form>
      </article>

      <h3>Gonderilerim</h3>
      <div className="post-list">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} currentUser={user} onUpdate={fetchMyPosts} />
        ))}
      </div>
    </section>
  );
}
