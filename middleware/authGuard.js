const jwt = require("jsonwebtoken");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

module.exports = async function authGuard(req, res, next) {
  try {
    const authHeader = req.headers.authorization || "";
    const [scheme, token] = authHeader.split(" ");

    if (scheme !== "Bearer" || !token) {
      return res.status(401).json({ error: "Yetkisiz erişim" });
    }

    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await prisma.user.findUnique({
      where: { id: payload.id },
      select: { id: true, name: true, email: true, role: true, avatarUrl: true, bio: true }
    });

    if (!user) {
      return res.status(401).json({ error: "Geçersiz kullanıcı" });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ error: "Token geçersiz" });
  }
};
