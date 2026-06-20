# 📚 API Documentation

## Base URL
```
Development: http://localhost:5000/api
Production: https://api.messmanager.bd/api
```

## Authentication
All authenticated endpoints require the `Authorization` header:
```
Authorization: Bearer <accessToken>
```

## Response Format
All API responses follow this format:
```json
{
  "success": true,
  "data": { /* ... */ },
  "message": "Success message (optional)"
}
```

Error responses:
```json
{
  "success": false,
  "error": "Error message",
  "statusCode": 400
}
```

---

## Authentication Endpoints

### Register
```
POST /auth/register
Content-Type: application/json

{
  "name": "User Name",
  "email": "user@example.com",
  "phone": "01712345678",
  "password": "SecurePass@123",
  "address": "123 Main St",
  "district": "Dhaka",
  "mess": "mess-id" (optional)
}

Response: 201 Created
{
  "user": { ... },
  "accessToken": "...",
  "refreshToken": "..."
}
```

### Login
```
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecurePass@123"
}

Response: 200 OK
{
  "user": { ... },
  "accessToken": "...",
  "refreshToken": "..."
}
```

### Refresh Token
```
POST /auth/refresh
Content-Type: application/json

{
  "refreshToken": "..."
}

Response: 200 OK
{
  "accessToken": "..."
}
```

### Get Current User
```
GET /auth/me
Authorization: Bearer <accessToken>

Response: 200 OK
{
  "user": { ... }
}
```

### Logout
```
POST /auth/logout
Authorization: Bearer <accessToken>

Response: 200 OK
{
  "message": "Logged out successfully"
}
```

---

## Meal Endpoints

### Create Meal Entry
```
POST /meals
Authorization: Bearer <accessToken>
Content-Type: application/json

{
  "date": "2024-06-15",
  "breakfast": { "enabled": true, "count": 1 },
  "lunch": { "enabled": true, "count": 1 },
  "dinner": { "enabled": false, "count": 0 }
}

Response: 201 Created
{
  "meal": {
    "_id": "...",
    "member": "...",
    "date": "2024-06-15",
    "totalMeals": 2,
    "status": "confirmed"
  }
}
```

### Get Member Meals
```
GET /meals/my?startDate=2024-06-01&endDate=2024-06-30
Authorization: Bearer <accessToken>

Response: 200 OK
{
  "meals": [ { ... }, { ... } ],
  "total": 45,
  "avgPerDay": 1.5
}
```

### Update Meal
```
PUT /meals/:mealId
Authorization: Bearer <accessToken>
Content-Type: application/json

{
  "breakfast": { "enabled": true, "count": 1 },
  "lunch": { "enabled": true, "count": 1 },
  "dinner": { "enabled": true, "count": 1 }
}

Response: 200 OK
{ "meal": { ... } }
```

### Delete Meal
```
DELETE /meals/:mealId
Authorization: Bearer <accessToken>

Response: 200 OK
{ "message": "Meal deleted" }
```

---

## Payment Endpoints

### Create Payment
```
POST /payments
Authorization: Bearer <accessToken>
Content-Type: application/json

{
  "month": "2024-06-15",
  "amount": 5000,
  "method": "bkash",
  "transactionId": "BKX123456"
}

Response: 201 Created
{
  "payment": {
    "_id": "...",
    "amount": 5000,
    "method": "bkash",
    "status": "pending"
  }
}
```

### Get Monthly Bill
```
GET /payments/bill/:month
Authorization: Bearer <accessToken>

Response: 200 OK
{
  "bill": {
    "totalMeals": 45,
    "mealRate": 110,
    "mealCost": 4950,
    "guestMealCost": 0,
    "utilityPerMember": 500,
    "totalBill": 5450
  }
}
```

### Get Payment History
```
GET /payments/history?limit=12
Authorization: Bearer <accessToken>

Response: 200 OK
{
  "payments": [ { ... }, { ... } ]
}
```

### Get Due Amount
```
GET /payments/due
Authorization: Bearer <accessToken>

Response: 200 OK
{
  "due": 1500,
  "currentMonthBill": 5450,
  "paid": 3950
}
```

---

## Analytics Endpoints

### Member Dashboard Stats
```
GET /analytics/member-stats
Authorization: Bearer <accessToken>

Response: 200 OK
{
  "stats": {
    "totalMeals": 45,
    "dueAmount": 1500,
    "mealRate": 110,
    "lastPayment": 5000,
    "mealTrends": [ { date: "...", meals: 1 } ]
  }
}
```

### Manager Dashboard Stats
```
GET /analytics/manager-stats
Authorization: Bearer <accessToken>

Response: 200 OK
{
  "stats": {
    "totalMembers": 25,
    "totalMeals": 1125,
    "totalExpenses": 123750,
    "mealRate": 110,
    "revenue": 125000,
    "growthRate": 5.2
  }
}
```

### Expense Breakdown
```
GET /analytics/breakdown?month=2024-06-15
Authorization: Bearer <accessToken>

Response: 200 OK
{
  "breakdown": {
    "food": 80000,
    "utilities": 25000,
    "maintenance": 15000,
    "cleaning": 3750,
    "other": 0
  }
}
```

---

## Expense Endpoints

### Create Expense
```
POST /expenses
Authorization: Bearer <accessToken>
Content-Type: application/json

{
  "date": "2024-06-15",
  "description": "Weekly market",
  "category": "food",
  "amount": 5000,
  "vendor": "Local Market"
}

Response: 201 Created
{ "expense": { ... } }
```

### Get Expenses
```
GET /expenses?month=2024-06-15
Authorization: Bearer <accessToken>

Response: 200 OK
{ "expenses": [ { ... } ] }
```

---

## Member Management Endpoints (Manager Only)

### Get Members
```
GET /members?page=1&limit=20
Authorization: Bearer <accessToken>

Response: 200 OK
{
  "members": [ { ... } ],
  "total": 25,
  "pages": 2
}
```

### Update Member Status
```
PUT /members/:memberId/status
Authorization: Bearer <accessToken>
Content-Type: application/json

{
  "status": "active|suspended|archived"
}

Response: 200 OK
{ "member": { ... } }
```

---

## Error Responses

### Bad Request (400)
```json
{
  "success": false,
  "error": "Invalid input data",
  "statusCode": 400,
  "details": [ "email is required" ]
}
```

### Unauthorized (401)
```json
{
  "success": false,
  "error": "Authentication required",
  "statusCode": 401
}
```

### Forbidden (403)
```json
{
  "success": false,
  "error": "You don't have permission",
  "statusCode": 403
}
```

### Not Found (404)
```json
{
  "success": false,
  "error": "Resource not found",
  "statusCode": 404
}
```

### Server Error (500)
```json
{
  "success": false,
  "error": "Internal server error",
  "statusCode": 500
}
```

---

## Rate Limiting

All endpoints are rate-limited:
- **Limit**: 100 requests per 15 minutes
- **Headers**: 
  - `X-RateLimit-Limit: 100`
  - `X-RateLimit-Remaining: 99`
  - `X-RateLimit-Reset: 1686825600`

---

## Pagination

List endpoints support pagination:
```
GET /endpoint?page=1&limit=20&sort=-createdAt&search=query

Response:
{
  "data": [ ... ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "pages": 5
  }
}
```

---

## Testing with cURL

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "01712345678",
    "password": "Test@123"
  }'
```

### Create Meal
```bash
curl -X POST http://localhost:5000/api/meals \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "date": "2024-06-15",
    "breakfast": { "enabled": true, "count": 1 },
    "lunch": { "enabled": true, "count": 1 }
  }'
```

---

## Testing with Postman

1. Import this collection to Postman
2. Set environment variable: `base_url = http://localhost:5000/api`
3. Login to get `accessToken`
4. Use token in Authorization header
5. Test endpoints

---

## WebSocket Events (Socket.io)

### Client → Server
```javascript
// Connect
socket.on('connect', () => console.log('Connected'));

// Send notification
socket.emit('notification:read', { id: 'notif-id' });

// Send real-time update
socket.emit('update:meal', { mealId: '...', data: {} });
```

### Server → Client
```javascript
// Receive notification
socket.on('notification:new', (notification) => {});

// Receive real-time update
socket.on('update:meal', (meal) => {});

// Room broadcasts
socket.on('mess:update', (data) => {});
```

---

## Notes

- All timestamps are in ISO 8601 format
- Amounts are in BDT (Bangladeshi Taka)
- Phone numbers should include country code (0171...)
- Dates are in YYYY-MM-DD format
- IDs are MongoDB ObjectIds (24-char hex strings)

---

**API Version**: 1.0.0  
**Last Updated**: June 2024
