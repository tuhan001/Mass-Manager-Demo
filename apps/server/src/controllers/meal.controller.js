import { ROLES } from '../constants/roles.js';
import { Meal } from '../models/Meal.js';
import { Report } from '../models/Report.js';
import { calculateMealRate, buildMonthlySummary } from '../services/report.service.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { monthKey, normalizeDate } from '../utils/date.js';

export const upsertDailyMeal = asyncHandler(async (req, res) => {
  const member = req.user.role === ROLES.MEMBER ? req.user._id : req.body.member;
  const mess = req.user.role === ROLES.SUPER_ADMIN ? req.body.mess || req.user.mess : req.user.mess;

  if (!mess) throw new ApiError(400, 'Mess is required');
  if (!member) throw new ApiError(400, 'Member is required');

  const date = normalizeDate(req.body.date);
  const payload = {
    mess,
    member,
    date,
    breakfast: req.body.breakfast,
    lunch: req.body.lunch,
    dinner: req.body.dinner,
    enteredBy: req.user._id,
    status: req.body.status || 'confirmed'
  };

  const meal = await Meal.findOneAndUpdate({ mess, member, date }, payload, {
    upsert: true,
    new: true,
    runValidators: true,
    setDefaultsOnInsert: true
  });

  res.json({ success: true, data: meal });
});

export const getMealRate = asyncHandler(async (req, res) => {
  const mess = req.query.mess || req.user.mess;
  if (!mess) throw new ApiError(400, 'Mess is required');

  const data = await calculateMealRate({
    mess,
    month: req.query.month || monthKey()
  });

  res.json({ success: true, data });
});

export const closeMonth = asyncHandler(async (req, res) => {
  const mess = req.body.mess || req.user.mess;
  if (!mess) throw new ApiError(400, 'Mess is required');

  const summary = await buildMonthlySummary({ mess, month: req.body.month || monthKey() });
  const report = await Report.create({
    mess,
    type: 'monthly',
    period: { month: summary.month },
    data: summary,
    generatedBy: req.user._id
  });

  res.status(201).json({ success: true, data: report });
});
