import { PAYMENT_STATUS } from '../constants/payment.js';
import { ROLES } from '../constants/roles.js';
import { Complaint } from '../models/Complaint.js';
import { Expense } from '../models/Expense.js';
import { Meal } from '../models/Meal.js';
import { Mess } from '../models/Mess.js';
import { Payment } from '../models/Payment.js';
import { User } from '../models/User.js';
import { buildMonthlySummary } from '../services/report.service.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { lastMonths, monthKey, monthRange } from '../utils/date.js';

function mealSumExpression() {
  return {
    $add: [
      { $cond: ['$breakfast.enabled', '$breakfast.count', 0] },
      { $cond: ['$lunch.enabled', '$lunch.count', 0] },
      { $cond: ['$dinner.enabled', '$dinner.count', 0] }
    ]
  };
}

export const dashboard = asyncHandler(async (req, res) => {
  const month = req.query.month || monthKey();
  const { start, end } = monthRange(month);
  const messScope = req.user.role === ROLES.SUPER_ADMIN ? {} : { mess: req.user.mess };

  const months = lastMonths(6);
  const [summary, totalMesses, openComplaints, growth, mealTrend] = await Promise.all([
    buildMonthlySummary({
      mess: req.user.role === ROLES.SUPER_ADMIN ? req.query.mess : req.user.mess,
      month
    }),
    req.user.role === ROLES.SUPER_ADMIN ? Mess.countDocuments({ status: 'active' }) : Promise.resolve(1),
    Complaint.countDocuments({ ...messScope, status: { $in: ['open', 'in_review'] } }),
    Payment.aggregate([
      {
        $match: {
          ...messScope,
          month: { $in: months },
          status: PAYMENT_STATUS.VERIFIED
        }
      },
      { $group: { _id: '$month', revenue: { $sum: '$amount' } } },
      { $sort: { _id: 1 } }
    ]),
    Meal.aggregate([
      { $match: { ...messScope, date: { $gte: start, $lte: end } } },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$date' } },
          meals: { $sum: mealSumExpression() }
        }
      },
      { $sort: { _id: 1 } }
    ])
  ]);

  const growthMap = new Map(growth.map((item) => [item._id, item.revenue]));

  res.json({
    success: true,
    data: {
      ...summary,
      totalMesses,
      openComplaints,
      monthlyGrowth: months.map((item) => ({
        month: item,
        revenue: growthMap.get(item) || 0
      })),
      mealTrend: mealTrend.map((item) => ({
        date: item._id,
        meals: item.meals
      }))
    }
  });
});
