const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

exports.getFeed = async (req, res) => {
  try {
    const posts = await prisma.post.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        author: { select: { id: true, name: true, avatarUrl: true } },
        comments: {
          include: { author: { select: { id: true, name: true } } },
          orderBy: { createdAt: "asc" }
        },
        likes: { select: { userId: true } },
        _count: { select: { likes: true, comments: true } }
      }
    });

    return res.json({ posts });
  } catch (error) {
    return res.status(500).json({ error: "Feed getirilemedi" });
  }
};

exports.createPost = async (req, res) => {
  try {
    const { content, imageUrl } = req.body;
    if (!content || content.trim().length === 0) {
      return res.status(400).json({ error: "Gönderi boş olamaz" });
    }

    const post = await prisma.post.create({
      data: { content: content.trim(), imageUrl, authorId: req.user.id },
      include: {
        author: { select: { id: true, name: true, avatarUrl: true } },
        comments: {
          include: { author: { select: { id: true, name: true } } },
          orderBy: { createdAt: "asc" }
        },
        likes: { select: { userId: true } },
        _count: { select: { likes: true, comments: true } }
      }
    });

    return res.status(201).json({ post });
  } catch (error) {
    return res.status(500).json({ error: "Gönderi oluşturulamadı" });
  }
};

exports.toggleLike = async (req, res) => {
  try {
    const postId = parseInt(req.params.id, 10);
    const userId = req.user.id;

    if (Number.isNaN(postId)) {
      return res.status(400).json({ error: "Geçersiz gönderi id" });
    }

    const post = await prisma.post.findUnique({ where: { id: postId } });
    if (!post) {
      return res.status(404).json({ error: "Gönderi bulunamadı" });
    }

    const existing = await prisma.like.findUnique({
      where: { userId_postId: { userId, postId } }
    });

    if (existing) {
      await prisma.like.delete({ where: { id: existing.id } });
      return res.json({ liked: false, message: "Beğeni kaldırıldı" });
    }

    await prisma.like.create({ data: { userId, postId } });
    return res.json({ liked: true, message: "Beğenildi" });
  } catch (error) {
    return res.status(500).json({ error: "Beğeni işlemi başarısız" });
  }
};

exports.addComment = async (req, res) => {
  try {
    const postId = parseInt(req.params.id, 10);
    const { text } = req.body;

    if (Number.isNaN(postId)) {
      return res.status(400).json({ error: "Geçersiz gönderi id" });
    }

    if (!text || text.trim().length === 0) {
      return res.status(400).json({ error: "Yorum boş olamaz" });
    }

    const post = await prisma.post.findUnique({ where: { id: postId } });
    if (!post) {
      return res.status(404).json({ error: "Gönderi bulunamadı" });
    }

    const comment = await prisma.comment.create({
      data: { text: text.trim(), authorId: req.user.id, postId },
      include: { author: { select: { id: true, name: true } } }
    });

    return res.status(201).json({ comment });
  } catch (error) {
    return res.status(500).json({ error: "Yorum eklenemedi" });
  }
};

exports.deletePost = async (req, res) => {
  try {
    const postId = parseInt(req.params.id, 10);
    if (Number.isNaN(postId)) {
      return res.status(400).json({ error: "Geçersiz gönderi id" });
    }

    const post = await prisma.post.findUnique({ where: { id: postId } });
    if (!post) {
      return res.status(404).json({ error: "Gönderi bulunamadı" });
    }

    if (post.authorId !== req.user.id) {
      return res.status(403).json({ error: "Sadece kendi gönderinizi silebilirsiniz" });
    }

    await prisma.post.delete({ where: { id: postId } });
    return res.json({ message: "Gönderi silindi" });
  } catch (error) {
    return res.status(500).json({ error: "Gönderi silinemedi" });
  }
};

exports.getMyPosts = async (req, res) => {
  try {
    const posts = await prisma.post.findMany({
      where: { authorId: req.user.id },
      orderBy: { createdAt: "desc" },
      include: {
        author: { select: { id: true, name: true, avatarUrl: true } },
        comments: {
          include: { author: { select: { id: true, name: true } } },
          orderBy: { createdAt: "asc" }
        },
        likes: { select: { userId: true } },
        _count: { select: { likes: true, comments: true } }
      }
    });

    return res.json({ posts });
  } catch (error) {
    return res.status(500).json({ error: "Kullanıcı gönderileri getirilemedi" });
  }
};
