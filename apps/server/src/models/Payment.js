import mongoose from 'mongoose';
import { paymentMethodValues, paymentStatusValues, PAYMENT_STATUS } from '../constants/payment.js';

const paymentSchema = new mongoose.Schema(
  {
    mess: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Mess',
      required: true,
      index: true
    },
    member: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    month: {
      type: String,
      required: true,
      index: true
    },
    amount: {
      type: Number,
      required: true,
      min: 1
    },
    method: {
      type: String,
      enum: paymentMethodValues,
      required: true
    },
    status: {
      type: String,
      enum: paymentStatusValues,
      default: PAYMENT_STATUS.PENDING,
      index: true
    },
    transactionId: {
      type: String,
      trim: true
    },
    senderNumber: String,
    providerReference: String,
    screenshot: {
      url: String,
      publicId: String
    },
    note: String,
    rejectionReason: String,
    submittedAt: Date,
    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    verifiedAt: Date
  },
  { timestamps: true }
);

paymentSchema.index({ mess: 1, member: 1, month: 1 });
paymentSchema.index({ transactionId: 1, method: 1 }, { sparse: true });

export const Payment = mongoose.model('Payment', paymentSchema);
