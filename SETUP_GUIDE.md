# 🏢 Mess Management System - Complete Setup Guide

## ⚠️ MongoDB Connection Issue - SOLUTION

Your current error: `ECONNREFUSED 127.0.0.1:27017`

### Option 1: MongoDB Local Installation (Recommended for Development)

**Windows:**
1. Download: https://www.mongodb.com/try/download/community
2. Run installer and follow setup
3. MongoDB runs on `mongodb://127.0.0.1:27017` by default

**Verify Installation:**
```bash
mongosh
```

### Option 2: MongoDB Atlas (Cloud - Production Ready)

1. Go to: https://www.mongodb.com/cloud/atlas
2. Create account → Create cluster
3. Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/mess_manager_bd`
4. Update `.env`: `MONGO_URI=<your-atlas-connection-string>`

### Option 3: Docker (Recommended for Production)

```bash
docker run -d --name mongodb -p 27017:27017 mongo:latest
```

## 📋 Environment Setup

Create `.env` file in `apps/server/`:

```env
# Server
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:5173

# MongoDB
MONGO_URI=mongodb://127.0.0.1:27017/mess_manager_bd

# JWT Secrets (Generate strong ones for production)
JWT_ACCESS_SECRET=your-super-secret-access-key-min-32-chars
JWT_REFRESH_SECRET=your-super-secret-refresh-key-min-32-chars
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=30d

# Cloudinary (Image Uploads)
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
EMAIL_FROM=Mess Manager BD <noreply@messmanager.bd>

# Payment Gateways
BKASH_BASE_URL=https://sandbox.bkash.com
BKASH_APP_KEY=your-key
BKASH_APP_SECRET=your-secret
BKASH_USERNAME=your-username
BKASH_PASSWORD=your-password

NAGAD_BASE_URL=https://sandbox.nagad.com.bd
NAGAD_MERCHANT_ID=your-id
NAGAD_PUBLIC_KEY=your-public-key
NAGAD_PRIVATE_KEY=your-private-key

ROCKET_MERCHANT_ID=your-id
ROCKET_SECRET=your-secret
```

## 🚀 Installation Steps

```bash
# Install root dependencies
npm install

# Install client dependencies
cd apps/client
npm install

# Install server dependencies
cd ../server
npm install

# Start MongoDB (if local)
# Windows: mongod
# Or use Docker: docker run -d --name mongodb -p 27017:27017 mongo:latest

# Terminal 1: Start Backend (from apps/server)
npm run dev

# Terminal 2: Start Frontend (from apps/client)
npm run dev
```

## 📂 Project Structure

```
Mass Manager/
├── apps/
│   ├── client/           (React + Vite + Tailwind)
│   └── server/           (Express + MongoDB)
├── .env                  (Environment variables)
└── DEPLOYMENT.md         (Deployment guide)
```

## ✅ What's Implemented

### Backend
- ✅ MongoDB Models & Mongoose Schemas
- ✅ Express REST APIs
- ✅ JWT Authentication with Refresh Tokens
- ✅ Role-Based Access Control (RBAC)
- ✅ Payment Gateway Integration
- ✅ Email Notifications
- ✅ Socket.io Real-time Notifications
- ✅ Error Handling & Validation
- ✅ Security (Helmet, Rate Limiting, Input Validation)

### Frontend
- ✅ React + Vite Setup
- ✅ Tailwind CSS + Dark Mode
- ✅ Framer Motion Animations
- ✅ React Router DOM
- ✅ Context API (Auth & Theme)
- ✅ API Integration with Axios
- ✅ React Hook Form Validation
- ✅ Responsive Mobile-First Design

### Features
- ✅ User Authentication (Register/Login)
- ✅ Role-Based Dashboards
- ✅ Meal Management
- ✅ Payment Integration
- ✅ Real-time Notifications
- ✅ Reports & Analytics

## 🔧 Next Steps

1. **Fix MongoDB Connection** → Follow Option 1, 2, or 3 above
2. **Update .env** → Add your credentials
3. **Seed Database** → `npm run seed` in `apps/server`
4. **Start Development** → Run dev servers
5. **Deploy** → See `DEPLOYMENT.md`

---

**Need Help?** Check individual component README files or documentation.
