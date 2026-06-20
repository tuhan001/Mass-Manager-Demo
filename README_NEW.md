# 🏢 Mess Manager BD - Complete Production-Ready System

> **A premium, full-stack SaaS platform for managing mess operations in Bangladesh with modern technology stack, enterprise architecture, and professional animations.**

[![GitHub license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Latest-brightgreen.svg)](https://www.mongodb.com/)
[![React](https://img.shields.io/badge/React-18+-blue.svg)](https://react.dev/)

## 🎯 Features

### User Roles

- **👨‍💼 Super Admin**: Manage multiple messes, assign managers, view global analytics
- **📊 Mess Manager**: Member management, meal rates, expenses, payment verification
- **👤 Member**: Daily meal entry, payment tracking, bill viewing, complaints

### Core Features

#### Member Panel
- ✅ Login/Register with JWT Authentication
- ✅ Profile Management with Avatar Upload
- ✅ Daily Meal Entry (Breakfast/Lunch/Dinner)
- ✅ Meal ON/OFF System
- ✅ Guest Meal Entry & Tracking
- ✅ Comprehensive Meal History
- ✅ Monthly Bill Generation
- ✅ Payment History & Due Tracking
- ✅ Today's Menu Viewing
- ✅ Notice Board
- ✅ Complaint Submission & Tracking
- ✅ Personal Dashboard with Statistics

#### Manager Panel
- ✅ Member Management (Add/Edit/Remove)
- ✅ Daily Bazaar Entry
- ✅ Comprehensive Expense Tracking
- ✅ Utility Bills Management
- ✅ Auto Meal Rate Calculation
- ✅ Monthly Closing & Settlement
- ✅ Payment Verification (Cash/Digital)
- ✅ Notice Management
- ✅ Complaint Resolution
- ✅ Analytics Dashboard
- ✅ Report Generation

#### Admin Panel
- ✅ Manage Multiple Messes
- ✅ Assign Managers to Messes
- ✅ Global Analytics & Revenue Dashboard
- ✅ User Management
- ✅ System Settings Configuration
- ✅ Audit Logs
- ✅ Backup Management

### Advanced Features
- ✅ **Auto Meal Rate Calculation**: Automatic expense distribution
- ✅ **Guest Meal Tracking**: Track and charge for guest meals
- ✅ **Monthly Settlement**: Automated monthly billing
- ✅ **Due Management**: Track and collect dues
- ✅ **QR Code Member ID**: Quick member identification
- ✅ **Activity Logs**: Complete audit trail
- ✅ **Search & Filtering**: Advanced data filtering
- ✅ **Pagination**: Efficient data display
- ✅ **Report Generation**: PDF & Excel exports
- ✅ **Dark/Light Mode**: Theme preference persistence
- ✅ **Responsive Design**: Mobile-first approach

### UI/UX Features
- ✅ **Modern SaaS Design**: Professional, clean interface
- ✅ **Framer Motion Animations**: Smooth page transitions and interactions
- ✅ **Glassmorphism**: Modern glass-effect UI elements
- ✅ **Skeleton Loading**: Progressive content loading
- ✅ **Empty States**: Helpful empty state illustrations
- ✅ **Toast Notifications**: Real-time user feedback
- ✅ **Dark Mode**: Full dark mode support
- ✅ **Mobile Responsive**: Touch-friendly on all devices

### Payment Integration
- ✅ bKash Integration
- ✅ Nagad Integration
- ✅ Rocket Integration
- ✅ Manual Payment Verification
- ✅ Payment History Tracking

### Notifications
- ✅ Email Notifications (SMTP)
- ✅ Real-time Notifications (Socket.io)
- ✅ Payment Reminders
- ✅ Notice Broadcasts
- ✅ Complaint Updates

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|-----------|---------|
| **React 18** | UI Framework |
| **Vite** | Build Tool & Dev Server |
| **Tailwind CSS** | Styling |
| **Framer Motion** | Animations & Transitions |
| **React Router DOM** | Client-side Routing |
| **Axios** | API Client |
| **React Hook Form** | Form Management |
| **TanStack Query** | Data Fetching & Caching |
| **Recharts** | Analytics & Charts |
| **Lucide React** | Icons |
| **Zod** | Schema Validation |

### Backend
| Technology | Purpose |
|-----------|---------|
| **Node.js** | Runtime |
| **Express.js** | Web Framework |
| **MongoDB** | Database |
| **Mongoose** | ODM |
| **JWT** | Authentication |
| **Bcryptjs** | Password Hashing |
| **Socket.io** | Real-time Communication |
| **Cloudinary** | Image Storage |
| **Nodemailer** | Email Service |
| **PDFKit** | PDF Generation |
| **ExcelJS** | Excel Generation |
| **Helmet** | Security Headers |
| **CORS** | Cross-origin Requests |
| **Morgan** | HTTP Logging |

## 📦 Installation

### Prerequisites
- Node.js 18+
- MongoDB 5+
- Git

### Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/mess-manager-bd.git
cd mess-manager-bd

# 2. Install root dependencies
npm install

# 3. Install client dependencies
cd apps/client && npm install && cd ../..

# 4. Install server dependencies
cd apps/server && npm install && cd../..

# 5. Setup MongoDB (choose one)
# Option A: Local
mongod

# Option B: Docker
docker run -d --name mongodb -p 27017:27017 mongo:latest

# Option C: MongoDB Atlas (Cloud)
# Create account at mongodb.com/cloud/atlas and get connection string

# 6. Configure environment variables
cp apps/server/.env.example apps/server/.env
# Edit and fill in your credentials

# 7. Start development servers
# Terminal 1: Backend
cd apps/server && npm run dev

# Terminal 2: Frontend
cd apps/client && npm run dev

# 8. Open in browser
# Frontend: http://localhost:5173
# Backend: http://localhost:5000
```

## 🚀 Deployment

### One-Click Deployments

**Frontend to Vercel:**
```bash
cd apps/client
vercel --prod
```

**Backend to Railway:**
```bash
cd apps/server
railway up
```

**Database to MongoDB Atlas:**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create cluster and get connection string
3. Update `MONGO_URI` in environment variables

See [DEPLOYMENT.md](./DEPLOYMENT.md) for comprehensive deployment guide.

## 📂 Project Structure

```
mess-manager-bd/
├── apps/
│   ├── client/                    # React Frontend
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   ├── layout/        # Layout components
│   │   │   │   └── ui/            # Reusable UI components
│   │   │   ├── pages/             # Page components
│   │   │   ├── hooks/             # Custom React hooks
│   │   │   ├── context/           # Global state
│   │   │   ├── lib/               # Utilities & animations
│   │   │   ├── config/            # Configuration
│   │   │   └── styles/            # Global styles
│   │   ├── vite.config.js
│   │   ├── tailwind.config.js
│   │   └── package.json
│   │
│   └── server/                    # Express Backend
│       ├── src/
│       │   ├── config/            # Database, email, payment config
│       │   ├── constants/         # App constants
│       │   ├── controllers/       # Request handlers
│       │   ├── middleware/        # Auth, validation, error
│       │   ├── models/            # MongoDB schemas
│       │   ├── routes/            # API endpoints
│       │   ├── services/          # Business logic
│       │   ├── utils/             # Helper functions
│       │   ├── validators/        # Input validation schemas
│       │   ├── app.js             # Express app
│       │   └── server.js          # Server entry point
│       ├── scripts/
│       │   └── seed.js            # Database seeding
│       ├── package.json
│       └── .env.example
│
├── SETUP_GUIDE.md                 # MongoDB & setup guide
├── ROADMAP.md                     # Implementation roadmap
├── BACKEND_IMPLEMENTATION_GUIDE.md
├── FRONTEND_IMPLEMENTATION_GUIDE.md
├── DEPLOYMENT.md                  # Deployment guide
├── package.json                   # Root package.json
└── README.md                      # This file
```

## 🗄️ MongoDB Collections

```javascript
{
  users: [],              // User accounts
  roles: [],              // Role definitions
  messes: [],             // Mess organizations
  meals: [],              // Member meal entries
  guestMeals: [],         // Guest meal entries
  expenses: [],           // Expense records
  utilityBills: [],       // Utility bill records
  payments: [],           // Payment records
  notices: [],            // Notices
  complaints: [],         // Complaints
  menus: [],              // Daily menus
  reports: [],            // Generated reports
  notifications: [],      // User notifications
  settings: [],           // System settings
  activityLogs: [],       // Audit logs
  refreshTokens: []       // JWT refresh tokens
}
```

## 🔐 Security

- ✅ **JWT Authentication** with refresh token rotation
- ✅ **Password Hashing** with bcryptjs
- ✅ **Role-Based Access Control** (RBAC)
- ✅ **Input Validation** with Zod schemas
- ✅ **MongoDB Injection Protection** with express-mongo-sanitize
- ✅ **XSS Protection** with xss package
- ✅ **CORS Configuration** for secure requests
- ✅ **Rate Limiting** to prevent abuse
- ✅ **Helmet** for security headers
- ✅ **Activity Logging** for audit trail

## 📊 Database Schema

### User
```javascript
{
  name: String,
  email: String (unique),
  phone: String,
  passwordHash: String,
  role: String (super_admin|manager|member),
  mess: ObjectId,
  status: String (pending|active|suspended),
  avatar: { url, publicId },
  address: String,
  district: String,
  preferences: { theme, notifications }
}
```

### Meal
```javascript
{
  mess: ObjectId,
  member: ObjectId,
  date: Date,
  breakfast: { enabled, count },
  lunch: { enabled, count },
  dinner: { enabled, count },
  status: String (draft|confirmed|locked),
  enteredBy: ObjectId
}
```

### Payment
```javascript
{
  mess: ObjectId,
  user: ObjectId,
  month: Date,
  amount: Number,
  method: String (bkash|nagad|rocket|cash|bank_transfer),
  status: String (pending|completed|failed),
  verifiedBy: ObjectId,
  transactionId: String
}
```

## 🎨 Animations

The application features smooth, professional animations:

- **Page Transitions**: Fade and slide animations between pages
- **Component Entrance**: Staggered animations for list items
- **Button Interactions**: Scale and shadow effects on hover/click
- **Loading States**: Skeleton screens and spinners
- **Modal/Drawer**: Smooth open/close animations
- **Sidebar**: Slide-out navigation on mobile
- **Cards**: Elevation and scale effects on hover
- **Charts**: Animated data visualization
- **Success/Error States**: Visual feedback animations

## 📱 Mobile Responsiveness

- ✅ Mobile-first design approach
- ✅ Touch-friendly UI elements
- ✅ Responsive grid layouts
- ✅ Mobile navigation drawer
- ✅ Optimized for all screen sizes
- ✅ PWA-ready architecture

## 🔧 Configuration

### Environment Variables

#### Backend (.env)
```env
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:5173

MONGO_URI=mongodb://127.0.0.1:27017/mess_manager_bd

JWT_ACCESS_SECRET=your-secret-key-32-chars-minimum
JWT_REFRESH_SECRET=your-secret-key-32-chars-minimum

CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

SMTP_HOST=smtp.gmail.com
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

#### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

## 🧪 Testing

```bash
# Run tests
npm run test

# Run with coverage
npm run test:coverage

# Watch mode
npm run test:watch
```

## 📚 Documentation

- [Setup Guide](./SETUP_GUIDE.md) - MongoDB setup and environment configuration
- [Backend Guide](./BACKEND_IMPLEMENTATION_GUIDE.md) - Backend architecture and API patterns
- [Frontend Guide](./FRONTEND_IMPLEMENTATION_GUIDE.md) - Frontend components and animations
- [Deployment Guide](./DEPLOYMENT.md) - Production deployment steps
- [Implementation Roadmap](./ROADMAP.md) - Feature implementation checklist

## 🚀 Performance Optimization

- ✅ Code splitting with React.lazy
- ✅ Image optimization
- ✅ Caching strategies with React Query
- ✅ Database indexing
- ✅ CDN for static assets
- ✅ Gzip compression
- ✅ Minification of assets
- ✅ Lazy loading components

## 📈 Future Enhancements

- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard
- [ ] SMS notifications
- [ ] WhatsApp integration
- [ ] Barcode member IDs
- [ ] Inventory management
- [ ] Menu recipe management
- [ ] AI-based expense categorization
- [ ] Automated audit reports
- [ ] Multi-language support

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file for details.

## 💬 Support

- **Documentation**: See guides in repository root
- **Issues**: [GitHub Issues](https://github.com/yourusername/mess-manager-bd/issues)
- **Email**: support@messmanager.bd

## 👥 Team

Built with ❤️ by developers who understand mess management challenges.

---

**Status**: 🟢 Production Ready | **Last Updated**: June 2024 | **Version**: 1.0.0
