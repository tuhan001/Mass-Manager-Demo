# 🚀 Complete Production Deployment Guide

## Recommended Production Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Internet Users                        │
└────────────────┬────────────────────────────────────────┘
                 │
         ┌───────┴────────┐
         │                │
    ┌────▼────┐      ┌───▼─────┐
    │ Vercel  │      │ Netlify │
    │(Frontend)│      │(CDN)    │
    └────┬────┘      └────────┘
         │
    ┌────▼────────────────┐
    │  Domain (DNS)       │
    └────┬────────────────┘
         │
    ┌────▼──────────────────────┐
    │  Railway/Render Backend   │
    │  (Node.js + Express)      │
    └────┬──────────────────────┘
         │
    ┌────▼──────────────────────┐
    │  MongoDB Atlas (Cloud)    │
    │  - Automated Backups      │
    │  - High Availability      │
    └───────────────────────────┘
```

**Stack:**
- Frontend: Vercel, Netlify, or Cloudflare Pages
- Backend: Railway, Render, Fly.io, or AWS ECS
- Database: MongoDB Atlas
- Storage: Cloudinary
- Email: SendGrid, Mailgun, or SMTP
- Realtime: Socket.io on Express server

## Build Commands

```bash
npm install
npm run build
```

Frontend output:

```txt
apps/client/dist
```

Backend entrypoint:

```txt
apps/server/src/server.js
```

## Environment Variables

Set these in the backend hosting provider:

```txt
NODE_ENV=production
PORT=5000
CLIENT_URL=https://your-frontend-domain.com
MONGO_URI=mongodb+srv://...
JWT_ACCESS_SECRET=long-random-secret-at-least-32-chars
JWT_REFRESH_SECRET=another-long-random-secret-at-least-32-chars
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
SMTP_HOST=...
SMTP_PORT=587
SMTP_USER=...
SMTP_PASS=...
EMAIL_FROM="Mess Manager BD <noreply@your-domain.com>"
```

Set these in the frontend hosting provider:

```txt
VITE_API_URL=https://your-api-domain.com/api/v1
VITE_SOCKET_URL=https://your-api-domain.com
```

## Backend Deployment

1. Provision MongoDB Atlas and create a database user.
2. Configure the backend env variables.
3. Deploy from the repository root.
4. Use this start command:

```bash
npm --workspace apps/server run start
```

5. Confirm health:

```txt
GET https://your-api-domain.com/health
```

## Frontend Deployment

1. Set `VITE_API_URL` and `VITE_SOCKET_URL`.
2. Build command:

```bash
npm --workspace apps/client run build
```

3. Publish directory:

```txt
apps/client/dist
```

## Nginx Reverse Proxy Example

```nginx
server {
  server_name api.example.com;

  location / {
    proxy_pass http://127.0.0.1:5000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```

## Production Checklist

- Use strong JWT secrets and rotate on compromise.
- Keep `CLIENT_URL` exact; CORS blocks other origins.
- Enable MongoDB Atlas IP allow-list or private networking.
- Configure Cloudinary signed upload policies if direct browser uploads are added later.
- Use real SMTP credentials for email notifications.
- Add official bKash/Nagad/Rocket merchant credentials before provider checkout.
- Run `npm run seed` only for staging/demo environments.
- Schedule database backups through MongoDB Atlas or your infrastructure provider.
