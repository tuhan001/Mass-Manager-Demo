import ExcelJS from 'exceljs';
import PDFDocument from 'pdfkit';
import { PAYMENT_STATUS } from '../constants/payment.js';
import { Expense } from '../models/Expense.js';
import { GuestMeal } from '../models/GuestMeal.js';
import { Meal } from '../models/Meal.js';
import { Payment } from '../models/Payment.js';
import { User } from '../models/User.js';
import { UtilityBill } from '../models/UtilityBill.js';
import { monthRange } from '../utils/date.js';

const foodCategories = ['bazaar', 'grocery', 'fish_meat', 'vegetable'];

function mealSumExpression() {
  return {
    $add: [
      { $cond: ['$breakfast.enabled', '$breakfast.count', 0] },
      { $cond: ['$lunch.enabled', '$lunch.count', 0] },
      { $cond: ['$dinner.enabled', '$dinner.count', 0] }
    ]
  };
}

export async function calculateMealRate({ mess, month }) {
  const { start, end, key } = monthRange(month);
  const scope = { mess, date: { $gte: start, $lte: end } };

  const [mealAgg, guestAgg, foodAgg, utilityAgg] = await Promise.all([
    Meal.aggregate([{ $match: scope }, { $group: { _id: null, total: { $sum: mealSumExpression() } } }]),
    GuestMeal.aggregate([{ $match: scope }, { $group: { _id: null, total: { $sum: '$count' } } }]),
    Expense.aggregate([
      { $match: { mess, month: key, category: { $in: foodCategories } } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]),
    UtilityBill.aggregate([
      { $match: { mess, billingMonth: key } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ])
  ]);

  const regularMeals = mealAgg[0]?.total || 0;
  const guestMeals = guestAgg[0]?.total || 0;
  const totalMeals = regularMeals + guestMeals;
  const foodExpense = foodAgg[0]?.total || 0;
  const utilityExpense = utilityAgg[0]?.total || 0;

  return {
    month: key,
    regularMeals,
    guestMeals,
    totalMeals,
    foodExpense,
    utilityExpense,
    mealRate: totalMeals ? Number((foodExpense / totalMeals).toFixed(2)) : 0
  };
}

export async function buildMonthlySummary({ mess, month }) {
  const { start, end, key } = monthRange(month);
  const scope = mess ? { mess } : {};

  const [members, meals, expenses, utilities, payments, duePayments, categories] = await Promise.all([
    User.countDocuments(mess ? { mess, status: 'active' } : { status: 'active' }),
    Meal.aggregate([
      { $match: { ...scope, date: { $gte: start, $lte: end } } },
      { $group: { _id: null, total: { $sum: mealSumExpression() } } }
    ]),
    Expense.aggregate([
      { $match: { ...scope, month: key } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]),
    UtilityBill.aggregate([
      { $match: { ...scope, billingMonth: key } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]),
    Payment.aggregate([
      { $match: { ...scope, month: key, status: PAYMENT_STATUS.VERIFIED } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]),
    Payment.aggregate([
      { $match: { ...scope, month: key, status: { $in: [PAYMENT_STATUS.PENDING, PAYMENT_STATUS.SUBMITTED] } } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]),
    Expense.aggregate([
      { $match: { ...scope, month: key } },
      { $group: { _id: '$category', total: { $sum: '$amount' } } },
      { $sort: { total: -1 } }
    ])
  ]);

  return {
    month: key,
    totalMembers: members,
    totalMeals: meals[0]?.total || 0,
    totalExpenses: expenses[0]?.total || 0,
    utilityBills: utilities[0]?.total || 0,
    revenue: payments[0]?.total || 0,
    dueAmount: duePayments[0]?.total || 0,
    expenseCategories: categories.map((item) => ({ name: item._id, value: item.total })),
    mealRate: mess ? (await calculateMealRate({ mess, month: key })).mealRate : 0
  };
}

export function writeSummaryPdf(res, summary) {
  const doc = new PDFDocument({ margin: 48 });
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename=mess-report-${summary.month}.pdf`);
  doc.pipe(res);
  doc.fontSize(20).text('Mess Management Report', { align: 'center' });
  doc.moveDown();
  doc.fontSize(12).text(`Month: ${summary.month}`);
  doc.text(`Total Members: ${summary.totalMembers}`);
  doc.text(`Total Meals: ${summary.totalMeals}`);
  doc.text(`Meal Rate: BDT ${summary.mealRate}`);
  doc.text(`Total Expenses: BDT ${summary.totalExpenses}`);
  doc.text(`Utility Bills: BDT ${summary.utilityBills}`);
  doc.text(`Revenue: BDT ${summary.revenue}`);
  doc.text(`Due Amount: BDT ${summary.dueAmount}`);
  doc.moveDown();
  doc.fontSize(14).text('Expense Categories');
  summary.expenseCategories.forEach((item) => {
    doc.fontSize(11).text(`${item.name}: BDT ${item.value}`);
  });
  doc.end();
}

export async function writeSummaryExcel(res, summary) {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet('Summary');
  sheet.columns = [
    { header: 'Metric', key: 'metric', width: 28 },
    { header: 'Value', key: 'value', width: 18 }
  ];

  [
    ['Month', summary.month],
    ['Total Members', summary.totalMembers],
    ['Total Meals', summary.totalMeals],
    ['Meal Rate', summary.mealRate],
    ['Total Expenses', summary.totalExpenses],
    ['Utility Bills', summary.utilityBills],
    ['Revenue', summary.revenue],
    ['Due Amount', summary.dueAmount]
  ].forEach(([metric, value]) => sheet.addRow({ metric, value }));

  const categorySheet = workbook.addWorksheet('Expense Categories');
  categorySheet.columns = [
    { header: 'Category', key: 'name', width: 28 },
    { header: 'Amount', key: 'value', width: 18 }
  ];
  summary.expenseCategories.forEach((item) => categorySheet.addRow(item));

  res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  res.setHeader('Content-Disposition', `attachment; filename=mess-report-${summary.month}.xlsx`);
  await workbook.xlsx.write(res);
  res.end();
}
