# 🚀 Complete Backend Implementation Guide

## Architecture Overview

```
Backend Structure:
├── Controllers      (Request handling & response)
├── Services         (Business logic)
├── Models           (Database schemas)
├── Routes           (API endpoints)
├── Middleware       (Auth, validation, error handling)
├── Utils            (Helpers, constants)
└── Config           (Database, email, payments)
```

## Service Layer Pattern

Create `src/services/` files following this pattern:

### 1. Meal Service (`src/services/meal.service.js`)

```javascript
import { Meal, GuestMeal } from '../models/index.js';
import { ApiError } from '../utils/ApiError.js';

export class MealService {
  // Create meal entry
  static async createMeal(messId, memberId, date, slots, enteredBy) {
    const existing = await Meal.findOne({
      mess: messId,
      member: memberId,
      date: new Date(date).toDateString()
    });

    if (existing) throw new ApiError(400, 'Meal already entered for this date');

    const meal = await Meal.create({
      mess: messId,
      member: memberId,
      date: new Date(date),
      breakfast: slots.breakfast,
      lunch: slots.lunch,
      dinner: slots.dinner,
      enteredBy
    });

    return meal;
  }

  // Update meal entry
  static async updateMeal(mealId, slots, userId) {
    const meal = await Meal.findByIdAndUpdate(
      mealId,
      {
        breakfast: slots.breakfast,
        lunch: slots.lunch,
        dinner: slots.dinner
      },
      { new: true, runValidators: true }
    );

    if (!meal) throw new ApiError(404, 'Meal not found');
    return meal;
  }

  // Get member meal history
  static async getMemberMeals(messId, memberId, startDate, endDate) {
    const meals = await Meal.find({
      mess: messId,
      member: memberId,
      date: {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      }
    }).sort({ date: -1 });

    return meals;
  }

  // Calculate total meals in period
  static async calculateTotalMeals(messId, memberId, startDate, endDate) {
    const meals = await this.getMemberMeals(messId, memberId, startDate, endDate);
    return meals.reduce((total, meal) => total + meal.totalMeals, 0);
  }

  // Lock meals for a month (manager action)
  static async lockMonthMeals(messId, month) {
    const startDate = new Date(month);
    const endDate = new Date(month);
    endDate.setMonth(endDate.getMonth() + 1);

    await Meal.updateMany(
      {
        mess: messId,
        date: { $gte: startDate, $lt: endDate },
        status: 'confirmed'
      },
      { status: 'locked' }
    );
  }
}
```

### 2. Payment Service (`src/services/payment.service.js`)

```javascript
import { Payment, User, Meal, GuestMeal, Expense, UtilityBill } from '../models/index.js';
import { ApiError } from '../utils/ApiError.js';
import dayjs from 'dayjs';

export class PaymentService {
  // Calculate monthly bill
  static async calculateMonthlyBill(messId, memberId, month) {
    const startDate = dayjs(month).startOf('month').toDate();
    const endDate = dayjs(month).endOf('month').toDate();

    // Get member meals
    const meals = await Meal.find({
      mess: messId,
      member: memberId,
      date: { $gte: startDate, $lte: endDate }
    });

    const totalMeals = meals.reduce((sum, m) => sum + m.totalMeals, 0);

    // Get guest meals
    const guestMeals = await GuestMeal.find({
      mess: messId,
      member: memberId,
      date: { $gte: startDate, $lte: endDate },
      status: 'approved'
    });

    const guestMealCost = guestMeals.reduce((sum, gm) => sum + (gm.totalMeals * (gm.rate || 0)), 0);

    // Calculate total expenses and utilities
    const expenses = await Expense.find({
      mess: messId,
      date: { $gte: startDate, $lte: endDate }
    });

    const totalExpense = expenses.reduce((sum, e) => sum + e.amount, 0);

    const utilities = await UtilityBill.find({
      mess: messId,
      month: { $gte: startDate, $lte: endDate }
    });

    const totalUtility = utilities.reduce((sum, u) => sum + u.amount, 0);

    // Get member count
    const memberCount = await User.countDocuments({
      mess: messId,
      status: 'active'
    });

    // Calculate meal rate
    const mealRate = memberCount > 0 ? (totalExpense / (totalMeals || 1)) : 0;

    // Calculate utility per member
    const utilityPerMember = memberCount > 0 ? (totalUtility / memberCount) : 0;

    const totalBill = (totalMeals * mealRate) + guestMealCost + utilityPerMember;

    return {
      month,
      totalMeals,
      mealRate: parseFloat(mealRate.toFixed(2)),
      mealCost: parseFloat((totalMeals * mealRate).toFixed(2)),
      guestMealCost: parseFloat(guestMealCost.toFixed(2)),
      utilityPerMember: parseFloat(utilityPerMember.toFixed(2)),
      totalExpense,
      totalUtility,
      totalBill: parseFloat(totalBill.toFixed(2))
    };
  }

  // Record payment
  static async recordPayment(messId, userId, month, amount, method, transactionId) {
    const existing = await Payment.findOne({
      mess: messId,
      user: userId,
      month: new Date(month),
      status: { $in: ['completed', 'pending'] }
    });

    if (existing) throw new ApiError(400, 'Payment already recorded for this month');

    const payment = await Payment.create({
      mess: messId,
      user: userId,
      month: new Date(month),
      amount,
      method,
      transactionId,
      status: method === 'cash' ? 'pending' : 'completed'
    });

    return payment;
  }

  // Get member payment history
  static async getMemberPaymentHistory(messId, memberId, limit = 12) {
    const payments = await Payment.find({
      mess: messId,
      user: memberId
    })
      .sort({ month: -1 })
      .limit(limit)
      .populate('user', 'name email');

    return payments;
  }

  // Get due amount
  static async getDueAmount(messId, memberId) {
    const currentMonth = dayjs().startOf('month').toDate();
    
    const bill = await this.calculateMonthlyBill(messId, memberId, currentMonth);
    const payment = await Payment.findOne({
      mess: messId,
      user: memberId,
      month: currentMonth,
      status: 'completed'
    });

    const due = bill.totalBill - (payment?.amount || 0);
    return Math.max(0, due);
  }
}
```

### 3. Analytics Service (`src/services/analytics.service.js`)

```javascript
import { Meal, Payment, Expense, User, GuestMeal } from '../models/index.js';
import dayjs from 'dayjs';

export class AnalyticsService {
  static async getMessDashboard(messId, month = new Date()) {
    const startDate = dayjs(month).startOf('month').toDate();
    const endDate = dayjs(month).endOf('month').toDate();

    // Total members
    const totalMembers = await User.countDocuments({
      mess: messId,
      status: 'active'
    });

    // Total meals
    const meals = await Meal.find({
      mess: messId,
      date: { $gte: startDate, $lte: endDate }
    });

    const totalMeals = meals.reduce((sum, m) => sum + m.totalMeals, 0);

    // Total revenue (payments)
    const payments = await Payment.find({
      mess: messId,
      month: { $gte: startDate, $lte: endDate },
      status: 'completed'
    });

    const totalRevenue = payments.reduce((sum, p) => sum + p.amount, 0);

    // Total expenses
    const expenses = await Expense.find({
      mess: messId,
      date: { $gte: startDate, $lte: endDate }
    });

    const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);

    // Meal rate
    const mealRate = totalMeals > 0 ? (totalExpenses / totalMeals) : 0;

    // Pending payments
    const pendingPayments = await Payment.countDocuments({
      mess: messId,
      status: 'pending'
    });

    return {
      totalMembers,
      totalMeals,
      totalRevenue: parseFloat(totalRevenue.toFixed(2)),
      totalExpenses: parseFloat(totalExpenses.toFixed(2)),
      mealRate: parseFloat(mealRate.toFixed(2)),
      pendingPayments,
      growthRate: this.calculateGrowth(meals, startDate, endDate)
    };
  }

  static calculateGrowth(data, startDate, endDate) {
    const midDate = dayjs(startDate).add(15, 'days').toDate();
    const firstHalf = data.filter(d => d.date < midDate);
    const secondHalf = data.filter(d => d.date >= midDate);

    const firstTotal = firstHalf.reduce((sum, m) => sum + m.totalMeals, 0);
    const secondTotal = secondHalf.reduce((sum, m) => sum + m.totalMeals, 0);

    if (firstTotal === 0) return 0;
    return parseFloat((((secondTotal - firstTotal) / firstTotal) * 100).toFixed(2));
  }

  static async getExpenseBreakdown(messId, month = new Date()) {
    const startDate = dayjs(month).startOf('month').toDate();
    const endDate = dayjs(month).endOf('month').toDate();

    const expenses = await Expense.find({
      mess: messId,
      date: { $gte: startDate, $lte: endDate }
    });

    const breakdown = {};
    expenses.forEach(exp => {
      if (!breakdown[exp.category]) breakdown[exp.category] = 0;
      breakdown[exp.category] += exp.amount;
    });

    return breakdown;
  }
}
```

## Controller Pattern

Create controllers that use these services:

```javascript
// src/controllers/meal.controller.js
import { MealService } from '../services/meal.service.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const createMeal = asyncHandler(async (req, res) => {
  const { date, breakfast, lunch, dinner } = req.body;
  const meal = await MealService.createMeal(
    req.mess._id,
    req.user._id,
    date,
    { breakfast, lunch, dinner },
    req.user._id
  );

  res.status(201).json({ success: true, data: meal });
});

export const getMemberMeals = asyncHandler(async (req, res) => {
  const { startDate, endDate } = req.query;
  const meals = await MealService.getMemberMeals(
    req.mess._id,
    req.user._id,
    startDate,
    endDate
  );

  res.json({ success: true, data: meals });
});
```

## API Route Structure

```javascript
// Complete meal routes
router.post('/', requireAuth, createMeal);
router.get('/my', requireAuth, getMemberMeals);
router.put('/:id', requireAuth, updateMeal);
router.delete('/:id', requireAuth, deleteMeal);
router.get('/month/:month', requireAuth, getMonthMeals);

// Payment routes
router.post('/payments', requireAuth, recordPayment);
router.get('/payments/my', requireAuth, getMemberPayments);
router.get('/bill/:month', requireAuth, getMonthlyBill);
router.get('/due', requireAuth, getDue);

// Analytics routes
router.get('/dashboard', requireAuth, getDashboard);
router.get('/analytics/breakdown', requireAuth, getExpenseBreakdown);
```

## Key Implementation Steps

1. **Create all service classes** in `src/services/`
2. **Create controllers** that use services
3. **Create routes** that use controllers
4. **Add middleware** for auth and validation
5. **Add error handling** and logging
6. **Test thoroughly** with Postman

## Security Best Practices

- ✅ Validate all inputs
- ✅ Use role-based middleware
- ✅ Hash passwords with bcrypt
- ✅ Use JWT with refresh tokens
- ✅ Rate limit API endpoints
- ✅ Sanitize database queries
- ✅ Log all activities

## Performance Optimization

- ✅ Use indexes on frequently queried fields
- ✅ Implement pagination
- ✅ Cache common queries
- ✅ Use aggregation pipelines for complex queries
- ✅ Lazy load relationships

---

**Continue to Phase 3:** Frontend components with Framer Motion animations
