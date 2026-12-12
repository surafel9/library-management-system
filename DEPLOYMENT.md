# Deployment Guide

## 1. Backend (Render)

1. Create a new **Web Service** on [Render](https://render.com) connected to your GitHub repository.
2. Configure the service:
   - **Root Directory**: `.` (repository root)
   - **Build Command**: `npm install && npx prisma generate && npm run build`
   - **Start Command**: `npx prisma migrate deploy && node dist/main.js`
3. Add Environment Variables in Render:
   - `DATABASE_URL`: Your PostgreSQL connection string (e.g., Neon or Render Postgres).
   - `JWT_SECRET`: A strong random secret string.
   - `PORT`: `3000` (optional, Render sets `PORT` automatically).
4. Ensure `app.enableCors()` in `src/main.ts` allows your deployed frontend URL.

## 2. Frontend (Vercel)

1. Import the repository on [Vercel](https://vercel.com).
2. Configure the project:
   - **Root Directory**: `client`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Add Environment Variable:
   - `VITE_API_URL`: Your deployed Render backend URL (e.g., `https://library-api.onrender.com`).
4. Add a `client/vercel.json` SPA rewrite if deep links (like `/books/1` or `/admin`) return 404 on refresh:
   ```json
   {
     "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
   }
   ```

