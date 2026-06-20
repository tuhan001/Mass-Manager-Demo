import { PAYMENT_STATUS } from '../constants/payment.js';
import { Payment } from '../models/Payment.js';
import { createNotification } from '../services/notification.service.js';
import { initiatePayment } from '../services/payment.service.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const initiate = asyncHandler(async (req, res) => {
  const member = req.body.member || req.user._id;
  const data = await initiatePayment({
    method: req.body.method,
    amount: req.body.amount,
    member,
    month: req.body.month
  });

  res.json({ success: true, data });
});

export const verifyManualPayment = asyncHandler(async (req, res) => {
  const payment = await Payment.findById(req.params.id);
  if (!payment) throw new ApiError(404, 'Payment not found');

  const approved = req.body.status === PAYMENT_STATUS.VERIFIED;
  payment.status = approved ? PAYMENT_STATUS.VERIFIED : PAYMENT_STATUS.REJECTED;
  payment.verifiedBy = req.user._id;
  payment.verifiedAt = new Date();
  payment.rejectionReason = approved ? undefined : req.body.rejectionReason;
  await payment.save();

  await createNotification({
    user: payment.member,
    mess: payment.mess,
    title: approved ? 'Payment verified' : 'Payment rejected',
    message: approved
      ? `Your ${payment.month} payment of BDT ${payment.amount} has been verified.`
      : `Your ${payment.month} payment was rejected. Please review and resubmit.`,
    type: 'payment',
    actionUrl: '/member/payments'
  });

  res.json({ success: true, data: payment });
});
