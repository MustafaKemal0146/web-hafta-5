# MiniSosyal (Dockerized Production)

Express + Prisma + PostgreSQL + React tabanli mini sosyal medya uygulamasi.

## Stack

- Backend: Node.js, Express, Prisma, JWT, bcrypt
- Frontend: React (Vite), Axios, React Router
- Database: PostgreSQL
- Production runtime: Docker Compose (frontend Nginx uzerinden sunulur)

## Proje Yapisi

- `prisma/schema.prisma`: veritabani semasi
- `controllers/`: `authController.js`, `postController.js`, `adminController.js`
- `middleware/`: `authGuard.js`
- `routes/`: `authRoutes.js`, `postRoutes.js`, `adminRoutes.js`
- `server.js`: Express giris noktasi
- `client/`: React uygulamasi
- `docker-compose.yml`: production stack

## Hizli Baslangic (Production)

1. Gerekirse portlari bosalt: `80`, `3000`, `5432`
2. Projeyi calistir:
   - `docker compose up --build -d`
3. Uygulamaya git:
   - Frontend: [http://localhost](http://localhost)
   - API health: [http://localhost/api/health](http://localhost/api/health)
   - Admin panel: [http://localhost/admin](http://localhost/admin)

Servisleri durdurmak icin:

- `docker compose down`
- Veritabani volumesini da silmek icin: `docker compose down -v`

## Lokal Gelistirme

1. `.env` dosyasini kontrol et (ornek: `.env.example`)
2. PostgreSQL'i Docker ile ac:
   - `docker compose up -d postgres`
3. Migration:
   - `npx prisma migrate dev --name init`
4. Backend:
   - `npm run dev`
5. Frontend:
   - `cd client && npm run dev`

## Baslica Endpointler

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `PATCH /api/auth/me`
- `GET /api/posts`
- `GET /api/posts/me`
- `POST /api/posts`
- `DELETE /api/posts/:id`
- `POST /api/posts/:id/like`
- `POST /api/posts/:id/comments`
- `GET /api/admin/overview`
- `GET /api/admin/tables`
- `GET /api/admin/schema`

## Admin Panel (Ders Modu)

- URL: `/admin`
- Demo sifre: `admin123`
- Panel icerigi:
  - Toplam istatistik kartlari
  - PostgreSQL sema gorunumu
  - Tablo bazli veri listeleri (users, posts, comments, likes)
  - API endpoint durum kartlari