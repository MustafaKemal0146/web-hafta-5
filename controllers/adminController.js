const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

function toIso(value) {
  return value ? new Date(value).toISOString() : null;
}

exports.getOverview = async (req, res) => {
  try {
    const [users, posts, comments, likes] = await Promise.all([
      prisma.user.count(),
      prisma.post.count(),
      prisma.comment.count(),
      prisma.like.count()
    ]);

    const [latestUsers, latestPosts] = await Promise.all([
      prisma.user.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        select: { id: true, name: true, email: true, createdAt: true }
      }),
      prisma.post.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          content: true,
          createdAt: true,
          author: { select: { name: true } }
        }
      })
    ]);

    return res.json({
      stats: { users, posts, comments, likes },
      recent: {
        users: latestUsers.map((u) => ({ ...u, createdAt: toIso(u.createdAt) })),
        posts: latestPosts.map((p) => ({
          id: p.id,
          content: p.content,
          author: p.author.name,
          createdAt: toIso(p.createdAt)
        }))
      }
    });
  } catch (error) {
    return res.status(500).json({ error: "Admin ozet verisi alinamadi" });
  }
};

exports.getTables = async (req, res) => {
  try {
    const [users, posts, comments, likes] = await Promise.all([
      prisma.user.findMany({
        take: 8,
        orderBy: { createdAt: "desc" },
        select: { id: true, name: true, email: true, role: true, createdAt: true }
      }),
      prisma.post.findMany({
        take: 8,
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          content: true,
          createdAt: true,
          author: { select: { name: true } }
        }
      }),
      prisma.comment.findMany({
        take: 8,
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          text: true,
          postId: true,
          createdAt: true,
          author: { select: { name: true } }
        }
      }),
      prisma.like.findMany({
        take: 8,
        orderBy: { id: "desc" },
        select: { id: true, userId: true, postId: true }
      })
    ]);

    return res.json({
      tables: {
        users: users.map((u) => ({ ...u, createdAt: toIso(u.createdAt) })),
        posts: posts.map((p) => ({
          id: p.id,
          content: p.content.length > 72 ? `${p.content.slice(0, 72)}...` : p.content,
          author: p.author.name,
          createdAt: toIso(p.createdAt)
        })),
        comments: comments.map((c) => ({
          id: c.id,
          text: c.text.length > 72 ? `${c.text.slice(0, 72)}...` : c.text,
          author: c.author.name,
          postId: c.postId,
          createdAt: toIso(c.createdAt)
        })),
        likes
      }
    });
  } catch (error) {
    return res.status(500).json({ error: "Admin tablo verisi alinamadi" });
  }
};

exports.getSchema = async (req, res) => {
  return res.json({
    schema: {
      models: [
        {
          name: "users",
          fields: [
            "id (PK)",
            "name",
            "email (UNIQUE)",
            "password",
            "bio",
            "avatar_url",
            "role",
            "created_at"
          ]
        },
        {
          name: "posts",
          fields: ["id (PK)", "content", "image_url", "author_id (FK->users.id)", "created_at"]
        },
        {
          name: "comments",
          fields: ["id (PK)", "text", "author_id (FK->users.id)", "post_id (FK->posts.id)", "created_at"]
        },
        {
          name: "likes",
          fields: ["id (PK)", "user_id (FK->users.id)", "post_id (FK->posts.id)", "UNIQUE(user_id, post_id)"]
        }
      ],
      relations: [
        { from: "users", type: "1:N", to: "posts" },
        { from: "users", type: "1:N", to: "comments" },
        { from: "users", type: "1:N", to: "likes" },
        { from: "posts", type: "1:N", to: "comments" },
        { from: "users", type: "N:N(unique)", to: "posts (likes)" }
      ]
    }
  });
};
