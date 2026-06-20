# ✅ Complete Setup & Development Checklist

## Pre-Setup (Before You Start)

- [ ] **Install Node.js** (v18+): https://nodejs.org/
- [ ] **Install Git**: https://git-scm.com/
- [ ] **Install MongoDB** OR use Docker/Atlas (see below)
- [ ] **Create GitHub Account**: https://github.com/
- [ ] **Clone Repository**: `git clone <your-repo-url>`

## MongoDB Setup (Choose ONE)

### Option 1: Local MongoDB (Fastest for Development)

```bash
# Windows: Download from https://www.mongodb.com/try/download/community
# Mac: brew install mongodb-community
# Linux: sudo apt-get install mongodb

# Start MongoDB
# Windows: mongod
# Mac/Linux: brew services start mongodb-community

# Verify
mongosh
```

- [ ] MongoDB running on port 27017
- [ ] Test with: `mongosh`

### Option 2: Docker (Recommended)

```bash
# Install Docker from: https://www.docker.com/

# Run MongoDB in Docker
docker run -d --name mongodb -p 27017:27017 mongo:latest

# Verify
docker logs mongodb
```

- [ ] Docker installed
- [ ] MongoDB container running

### Option 3: MongoDB Atlas (Cloud - Best for Production)

```
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up with GitHub
3. Create Project → Create Cluster
4. Choose region (ap-southeast-1 for Bangladesh)
5. Create Database User
6. Add IP Address to whitelist
7. Copy Connection String
```

- [ ] MongoDB Atlas account created
- [ ] Cluster created
- [ ] Connection string copied

## Project Setup

### 1. Install Dependencies

```bash
# From project root
npm install

# Install client dependencies
cd apps/client
npm install

# Install server dependencies
cd ../server
npm install

# Back to root
cd ../..
```

- [ ] All dependencies installed without errors
- [ ] `node_modules` folders created in all directories

### 2. Configure Environment Variables

```bash
# Copy .env.example to .env
cd apps/server
cp .env.example .env

# Edit .env with your values
nano .env  # or use VS Code
```

**Required variables to fill:**
- [ ] `MONGO_URI` - MongoDB connection string
- [ ] `JWT_ACCESS_SECRET` - Random 32-char string (use: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`)
- [ ] `JWT_REFRESH_SECRET` - Another random 32-char string
- [ ] `CLOUDINARY_*` - (Optional, leave blank for now)
- [ ] `SMTP_*` - (Optional, leave blank for now)
- [ ] `BKASH_*`, `NAGAD_*`, `ROCKET_*` - (Optional for now)

### 3. Verify Backend Configuration

```bash
cd apps/server

# Check environment variables loaded
node -e "require('dotenv').config(); console.log(process.env.MONGO_URI)"

# Should output your MongoDB URI
```

- [ ] Environment variables loading correctly
- [ ] MongoDB URI recognized

## Start Development Servers

### Terminal 1: Backend Server

```bash
cd apps/server
npm run dev

# Expected output:
# MongoDB connected: 127.0.0.1
# API server running on http://localhost:5000
```

- [ ] Backend running on `http://localhost:5000`
- [ ] No errors in console
- [ ] MongoDB connected message appears

### Terminal 2: Frontend Server

```bash
cd apps/client
npm run dev

# Expected output:
# VITE v... dev server running at:
# > Local: http://localhost:5173/
```

- [ ] Frontend running on `http://localhost:5173`
- [ ] No build errors
- [ ] Hot reload working

## Initial Testing

### Backend API Test

```bash
# Test health endpoint
curl http://localhost:5000/api/health

# Expected response:
# {"status":"ok"}
```

- [ ] API responding
- [ ] CORS working

### Test Registration

```bash
# Via Postman or curl
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Test User",
  "email": "test@example.com",
  "phone": "01712345678",
  "password": "Test@1234"
}

# Expected: 201 Created with user data
```

- [ ] Registration working
- [ ] User created in database

### Frontend Test

1. Open `http://localhost:5173` in browser
2. Should see login page
3. Click through navigation
4. Check browser console for errors

- [ ] Frontend loads without errors
- [ ] Navigation works
- [ ] No console errors

## Database Seeding

```bash
cd apps/server
npm run seed

# Will create:
# - Demo Super Admin
# - Demo Manager
# - Demo Member
# - Sample Mess
```

- [ ] Seed script ran successfully
- [ ] Demo data in database
- [ ] Can login with demo accounts

**Demo Credentials:**

```
Super Admin:
Email: admin@example.com
Password: Admin@123

Manager:
Email: manager@example.com
Password: Manager@123

Member:
Email: member@example.com
Password: Member@123
```

## Code Editor Setup (VS Code Recommended)

```bash
# Install recommended extensions
# 1. ES7+ React/Redux/React-Native snippets
# 2. Tailwind CSS IntelliSense
# 3. MongoDB for VS Code
# 4. Thunder Client / REST Client
# 5. Prettier - Code formatter
```

- [ ] VS Code set up
- [ ] Extensions installed
- [ ] Prettier configured

## Git Setup

```bash
# Configure git (first time only)
git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"

# Create feature branch
git checkout -b feature/awesome-feature

# Add and commit changes
git add .
git commit -m "feat: add awesome feature"

# Push to GitHub
git push origin feature/awesome-feature
```

- [ ] Git configured
- [ ] First commit made
- [ ] Ready for feature development

## Development Workflow

### Before Writing Code

1. [ ] Create issue on GitHub describing feature
2. [ ] Create feature branch: `git checkout -b feature/issue-number`
3. [ ] Reference issue in commits

### While Writing Code

1. [ ] Follow code structure from guides
2. [ ] Keep console errors free
3. [ ] Test API with Postman/Thunder Client
4. [ ] Test UI in browser
5. [ ] Test on mobile (Chrome DevTools)

### Before Committing

```bash
# Format code
npm run lint

# Build test (optional)
npm run build

# Commit with meaningful message
git commit -m "feat: description of changes"
```

- [ ] Code formatted
- [ ] No lint errors
- [ ] Meaningful commit message

## Common Issues & Solutions

### MongoDB Won't Connect

```
Error: connect ECONNREFUSED 127.0.0.1:27017

Solution:
1. Make sure MongoDB is running
2. Check MONGO_URI in .env
3. For Docker: docker ps (check if container running)
4. For Atlas: Check IP whitelist
```

### Port Already in Use

```
Error: listen EADDRINUSE :::5000

Solution:
# Kill process on port 5000
# Windows: netstat -ano | findstr :5000 → taskkill /PID <PID> /F
# Mac/Linux: lsof -i :5000 → kill -9 <PID>
```

### Module Not Found

```
Error: Cannot find module '@/...'

Solution:
1. Make sure alias is in vite.config.js
2. Run: npm install
3. Restart dev server
```

### Cors Error

```
Error: Access to XMLHttpRequest blocked by CORS policy

Solution:
1. Check ALLOWED_ORIGINS in backend .env
2. Add your frontend URL
3. Restart backend server
```

## Next Steps

After successful setup:

1. [ ] Read [BACKEND_IMPLEMENTATION_GUIDE.md](../BACKEND_IMPLEMENTATION_GUIDE.md)
2. [ ] Read [FRONTEND_IMPLEMENTATION_GUIDE.md](../FRONTEND_IMPLEMENTATION_GUIDE.md)
3. [ ] Choose first feature to implement
4. [ ] Follow patterns from guides
5. [ ] Create Pull Request when ready

## Performance Check

```bash
# Check bundle size
cd apps/client
npm run build

# Expected: < 500KB gzipped

# Check build time
# Should take < 60 seconds
```

- [ ] Bundle size acceptable
- [ ] Build time reasonable
- [ ] No console warnings

## Before First Deployment

- [ ] Environment variables configured
- [ ] MongoDB Atlas cluster created
- [ ] Cloudinary account created (optional)
- [ ] Email service configured (optional)
- [ ] All tests passing
- [ ] Code review completed
- [ ] Ready for deployment!

## Deployment (Later)

See [DEPLOYMENT.md](../DEPLOYMENT.md) for:
- [ ] Railway (Backend)
- [ ] Vercel (Frontend)
- [ ] MongoDB Atlas (Database)
- [ ] Custom Domain
- [ ] SSL/HTTPS
- [ ] CI/CD Pipeline

---

**You're All Set! 🎉**

Start building amazing features. Remember:
- ✅ Keep it simple
- ✅ Follow patterns
- ✅ Test thoroughly
- ✅ Document changes
- ✅ Help others

**Happy Coding! 🚀**
