import { Report } from '../models/Report.js';
import { buildMonthlySummary, writeSummaryExcel, writeSummaryPdf } from '../services/report.service.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { monthKey } from '../utils/date.js';

function reportScope(req) {
  return req.user.role === 'super_admin' ? req.query.mess : req.user.mess;
}

export const summary = asyncHandler(async (req, res) => {
  const data = await buildMonthlySummary({ mess: reportScope(req), month: req.query.month || monthKey() });
  res.json({ success: true, data });
});

export const exportPdf = asyncHandler(async (req, res) => {
  const data = await buildMonthlySummary({ mess: reportScope(req), month: req.query.month || monthKey() });
  await Report.create({
    mess: reportScope(req),
    type: req.query.type || 'monthly',
    period: { month: data.month },
    data,
    generatedBy: req.user._id
  });
  writeSummaryPdf(res, data);
});

export const exportExcel = asyncHandler(async (req, res) => {
  const data = await buildMonthlySummary({ mess: reportScope(req), month: req.query.month || monthKey() });
  await Report.create({
    mess: reportScope(req),
    type: req.query.type || 'monthly',
    period: { month: data.month },
    data,
    generatedBy: req.user._id
  });
  await writeSummaryExcel(res, data);
});
