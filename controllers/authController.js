const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

function signToken(user) {
  return jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: "7d"
  });
}

exports.register = async (req, res) => {
  try {
    const { name, email, password, bio, avatarUrl } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: "name, email ve password zorunlu" });
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return res.status(409).json({ error: "Bu email zaten kayıtlı" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        bio: bio ?? "",
        avatarUrl: avatarUrl ?? ""
      },
      select: {
        id: true,
        name: true,
        email: true,
        bio: true,
        avatarUrl: true,
        role: true,
        createdAt: true
      }
    });

    const token = signToken(user);
    return res.status(201).json({ token, user });
  } catch (error) {
    return res.status(500).json({ error: "Kayıt sırasında hata oluştu" });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "email ve password zorunlu" });
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(401).json({ error: "Geçersiz kimlik bilgileri" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: "Geçersiz kimlik bilgileri" });
    }

    const safeUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      bio: user.bio,
      avatarUrl: user.avatarUrl,
      role: user.role,
      createdAt: user.createdAt
    };
    const token = signToken(user);

    return res.json({ token, user: safeUser });
  } catch (error) {
    return res.status(500).json({ error: "Giriş sırasında hata oluştu" });
  }
};

exports.getMe = async (req, res) => {
  return res.json({ user: req.user });
};

exports.updateProfile = async (req, res) => {
  try {
    const { name, bio, avatarUrl } = req.body;
    const updated = await prisma.user.update({
      where: { id: req.user.id },
      data: {
        ...(typeof name === "string" ? { name } : {}),
        ...(typeof bio === "string" ? { bio } : {}),
        ...(typeof avatarUrl === "string" ? { avatarUrl } : {})
      },
      select: {
        id: true,
        name: true,
        email: true,
        bio: true,
        avatarUrl: true,
        role: true,
        createdAt: true
      }
    });

    return res.json({ user: updated });
  } catch (error) {
    return res.status(500).json({ error: "Profil güncellenemedi" });
  }
};
