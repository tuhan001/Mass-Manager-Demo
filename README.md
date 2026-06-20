# Mess Manager BD

Production-ready full stack mess management system for Bangladesh. It includes role-based dashboards for Super Admin, Mess Manager, and Member, JWT access tokens, refresh-token rotation, Socket.io notifications, Cloudinary uploads, report export, and manual/mobile payment workflows for bKash, Nagad, and Rocket.

## Tech Stack

- Frontend: React.js, Vite, Tailwind CSS, Framer Motion, React Router DOM, Axios, React Hook Form, TanStack Query, Recharts, Lucide React
- Backend: Node.js, Express.js, Socket.io
- Database: MongoDB, Mongoose ODM
- Auth: JWT access tokens, refresh token rotation, RBAC
- Storage: Cloudinary
- Notifications: Email via SMTP/Nodemailer and real-time Socket.io
- Reports: PDFKit and ExcelJS

## Folder Structure

```txt
.
├── apps
│   ├── client
│   │   ├── src
│   │   │   ├── components/layout
│   │   │   ├── components/ui
│   │   │   ├── config
│   │   │   ├── context
│   │   │   ├── hooks
│   │   │   ├── lib
│   │   │   ├── pages
│   │   │   └── styles
│   │   ├── tailwind.config.js
│   │   └── vite.config.js
│   └── server
│       ├── scripts/seed.js
│       └── src
│           ├── config
│           ├── constants
│           ├── controllers
│           ├── middleware
│           ├── models
│           ├── routes
│           ├── services
│           ├── utils
│           └── validators
├── DEPLOYMENT.md
├── package.json
└── .env.example
```

## MongoDB Collections

- `users`: profile, auth identity, role, mess assignment, QR data, preferences
- `roles`: RBAC role labels and permissions
- `messes`: mess profile, manager, subscription, operational settings
- `meals`: daily breakfast/lunch/dinner on-off and counts
- `guestmeals`: host member, date, slot, count, guest charge
- `expenses`: bazaar and other expense entries with receipt metadata
- `utilitybills`: electricity, gas, water, internet, rent, split allocations
- `payments`: bKash/Nagad/Rocket/cash/bank submissions and verification
- `notices`: notice board with audience, priority, attachments
- `complaints`: member complaints and manager resolution lifecycle
- `menus`: daily breakfast/lunch/dinner menu
- `reports`: generated report snapshots and export metadata
- `notifications`: real-time and persisted notification feed
- `settings`: global, mess, or user scoped settings
- `activitylogs`: audit trail for create/update/delete and system actions
- `refreshtokens`: hashed refresh tokens with expiry and revocation

## Main API Routes

Base URL: `/api/v1`

- `POST /auth/register`, `POST /auth/login`, `POST /auth/refresh`, `POST /auth/logout`, `GET /auth/me`
- `GET/POST/PATCH/DELETE /messes`
- `GET/POST/PATCH/DELETE /users`
- `GET/POST/PATCH/DELETE /members`
- `GET/POST/PATCH/DELETE /meals`, `POST /meals/daily`, `GET /meals/rate`, `POST /meals/monthly-closing`
- `GET/POST/PATCH/DELETE /guest-meals`
- `GET/POST/PATCH/DELETE /expenses`
- `GET/POST/PATCH/DELETE /utility-bills`
- `GET/POST/PATCH/DELETE /payments`, `POST /payments/initiate`, `PATCH /payments/:id/verify`
- `GET/POST/PATCH/DELETE /notices`
- `GET/POST/PATCH/DELETE /complaints`
- `GET/POST/PATCH/DELETE /menus`
- `GET /reports/summary`, `GET /reports/export/pdf`, `GET /reports/export/excel`
- `GET /analytics/dashboard`
- `GET/POST/PATCH/DELETE /notifications`, `PATCH /notifications/:id/read`, `PATCH /notifications/read-all`
- `POST /uploads`
- `GET/POST/PATCH/DELETE /settings`
- `GET /activity-logs`

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Copy env files:

```bash
cp .env.example apps/server/.env
cp apps/client/.env.example apps/client/.env
```

3. Start MongoDB locally or set `MONGO_URI` to MongoDB Atlas.

4. Seed demo data:

```bash
npm run seed
```

5. Start both apps:

```bash
npm run dev
```

Demo credentials after seeding:

```txt
Super Admin: admin@mess.test / Password123!
Manager:     manager@mess.test / Password123!
Member:      karim@mess.test / Password123!
```

## Security

- Helmet, CORS allow-list, rate limiting, HPP protection
- MongoDB injection sanitization and XSS string sanitization
- bcrypt password hashing
- short-lived JWT access tokens
- hashed refresh tokens with rotation and revocation
- route-level RBAC and mess/member scoped data access
- production env validation for secrets

## Payment Notes

bKash, Nagad, and Rocket are implemented as provider-ready workflows with manual verification fallback. Add official merchant credentials in `apps/server/.env`; provider checkout URLs are returned when configured. Manual verification remains available for Bangladeshi mess operations where members submit transaction IDs or receipt screenshots.
"# Mass-Manager-Demo" 
