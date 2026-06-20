import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

// MESS SCHEMA
const messSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      index: true
    },
    address: {
      type: String,
      required: true
    },
    district: {
      type: String,
      required: true,
      index: true
    },
    phone: {
      type: String,
      required: true
    },
    bankAccount: {
      accountNumber: String,
      bankName: String,
      accountHolder: String,
      routingNumber: String
    },
    manager: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    totalMembers: {
      type: Number,
      default: 0,
      index: true
    },
    status: {
      type: String,
      enum: ['active', 'inactive', 'closed'],
      default: 'active',
      index: true
    },
    monthlyClosingDay: {
      type: Number,
      default: 1,
      min: 1,
      max: 28
    },
    settings: {
      guestMealAllowed: { type: Boolean, default: true },
      advancedBooking: { type: Boolean, default: true },
      autoMealRateCalculation: { type: Boolean, default: true },
      requireApprovalForPayment: { type: Boolean, default: true }
    }
  },
  { timestamps: true }
);

export const Mess = mongoose.model('Mess', messSchema);

// EXPENSE SCHEMA
const expenseSchema = new mongoose.Schema(
  {
    mess: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Mess',
      required: true,
      index: true
    },
    date: {
      type: Date,
      required: true,
      index: true
    },
    description: {
      type: String,
      required: true
    },
    category: {
      type: String,
      enum: ['food', 'utilities', 'maintenance', 'cleaning', 'other'],
      required: true,
      index: true
    },
    amount: {
      type: Number,
      required: true,
      min: 0
    },
    vendor: String,
    receipt: {
      url: String,
      publicId: String
    },
    notes: String,
    enteredBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    status: {
      type: String,
      enum: ['pending', 'verified', 'approved'],
      default: 'pending'
    }
  },
  { timestamps: true }
);

expenseSchema.index({ mess: 1, date: -1 });

export const Expense = mongoose.model('Expense', expenseSchema);

// UTILITY BILL SCHEMA
const utilityBillSchema = new mongoose.Schema(
  {
    mess: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Mess',
      required: true,
      index: true
    },
    month: {
      type: Date,
      required: true,
      index: true
    },
    type: {
      type: String,
      enum: ['electricity', 'gas', 'water', 'internet', 'other'],
      required: true
    },
    amount: {
      type: Number,
      required: true,
      min: 0
    },
    meterReading: {
      previous: Number,
      current: Number
    },
    bill: {
      url: String,
      publicId: String
    },
    notes: String,
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  },
  { timestamps: true }
);

utilityBillSchema.index({ mess: 1, month: -1, type: 1 });

export const UtilityBill = mongoose.model('UtilityBill', utilityBillSchema);

// PAYMENT SCHEMA
const paymentSchema = new mongoose.Schema(
  {
    mess: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Mess',
      required: true,
      index: true
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    month: {
      type: Date,
      required: true,
      index: true
    },
    amount: {
      type: Number,
      required: true,
      min: 0
    },
    method: {
      type: String,
      enum: ['bkash', 'nagad', 'rocket', 'cash', 'bank_transfer', 'manual'],
      required: true
    },
    transactionId: String,
    reference: String,
    status: {
      type: String,
      enum: ['pending', 'completed', 'failed', 'refunded'],
      default: 'pending',
      index: true
    },
    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    verifiedAt: Date,
    notes: String
  },
  { timestamps: true }
);

paymentSchema.index({ mess: 1, user: 1, month: -1 });
paymentSchema.index({ status: 1 });

export const Payment = mongoose.model('Payment', paymentSchema);

// NOTICE SCHEMA
const noticeSchema = new mongoose.Schema(
  {
    mess: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Mess',
      required: true,
      index: true
    },
    title: {
      type: String,
      required: true
    },
    content: {
      type: String,
      required: true
    },
    category: {
      type: String,
      enum: ['general', 'payment', 'maintenance', 'emergency', 'event'],
      default: 'general',
      index: true
    },
    priority: {
      type: String,
      enum: ['low', 'normal', 'high', 'urgent'],
      default: 'normal'
    },
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    status: {
      type: String,
      enum: ['active', 'archived'],
      default: 'active'
    },
    image: {
      url: String,
      publicId: String
    }
  },
  { timestamps: true }
);

noticeSchema.index({ mess: 1, createdAt: -1 });

export const Notice = mongoose.model('Notice', noticeSchema);

// COMPLAINT SCHEMA
const complaintSchema = new mongoose.Schema(
  {
    mess: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Mess',
      required: true,
      index: true
    },
    submittedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    category: {
      type: String,
      enum: ['food_quality', 'behavior', 'cleanliness', 'payment', 'other'],
      required: true
    },
    title: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    status: {
      type: String,
      enum: ['open', 'in_progress', 'resolved', 'closed'],
      default: 'open',
      index: true
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium'
    },
    responses: [{
      respondedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      response: String,
      attachments: [String],
      createdAt: Date
    }],
    resolvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    resolutionNotes: String,
    resolvedAt: Date
  },
  { timestamps: true }
);

complaintSchema.index({ mess: 1, submittedBy: 1 });
complaintSchema.index({ status: 1, priority: -1 });

export const Complaint = mongoose.model('Complaint', complaintSchema);

// GUEST MEAL SCHEMA
const guestMealSchema = new mongoose.Schema(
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
    date: {
      type: Date,
      required: true,
      index: true
    },
    guestName: String,
    guestPhone: String,
    breakfast: { type: Number, default: 0, min: 0 },
    lunch: { type: Number, default: 0, min: 0 },
    dinner: { type: Number, default: 0, min: 0 },
    totalMeals: {
      type: Number,
      required: true,
      min: 0
    },
    rate: Number,
    notes: String,
    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending'
    }
  },
  { timestamps: true }
);

guestMealSchema.index({ mess: 1, member: 1, date: -1 });

export const GuestMeal = mongoose.model('GuestMeal', guestMealSchema);

// MENU SCHEMA
const menuSchema = new mongoose.Schema(
  {
    mess: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Mess',
      required: true,
      index: true
    },
    date: {
      type: Date,
      required: true,
      unique: true,
      index: true
    },
    breakfast: String,
    lunch: String,
    dinner: String,
    specialNotes: String
  },
  { timestamps: true }
);

export const Menu = mongoose.model('Menu', menuSchema);

// NOTIFICATION SCHEMA
const notificationSchema = new mongoose.Schema(
  {
    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    mess: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Mess'
    },
    type: {
      type: String,
      enum: ['payment_reminder', 'notice', 'complaint_response', 'meal_approval', 'general'],
      required: true
    },
    title: String,
    message: String,
    link: String,
    read: {
      type: Boolean,
      default: false,
      index: true
    },
    readAt: Date
  },
  { timestamps: true }
);

notificationSchema.index({ recipient: 1, createdAt: -1 });

export const Notification = mongoose.model('Notification', notificationSchema);

// REPORT SCHEMA
const reportSchema = new mongoose.Schema(
  {
    mess: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Mess',
      required: true,
      index: true
    },
    type: {
      type: String,
      enum: ['daily', 'weekly', 'monthly', 'expense', 'payment', 'member'],
      required: true
    },
    period: {
      from: Date,
      to: Date
    },
    data: mongoose.Schema.Types.Mixed,
    generatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    exportFormat: {
      type: String,
      enum: ['pdf', 'excel', 'json'],
      default: 'pdf'
    },
    filePath: String
  },
  { timestamps: true }
);

reportSchema.index({ mess: 1, type: 1, createdAt: -1 });

export const Report = mongoose.model('Report', reportSchema);

// ACTIVITY LOG SCHEMA
const activityLogSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    mess: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Mess',
      index: true
    },
    action: {
      type: String,
      required: true,
      index: true
    },
    resourceType: String,
    resourceId: String,
    changes: mongoose.Schema.Types.Mixed,
    ipAddress: String,
    userAgent: String
  },
  { timestamps: true }
);

activityLogSchema.index({ user: 1, createdAt: -1 });
activityLogSchema.index({ mess: 1, createdAt: -1 });

export const ActivityLog = mongoose.model('ActivityLog', activityLogSchema);

// REFRESH TOKEN SCHEMA
const refreshTokenSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    tokenHash: {
      type: String,
      required: true
    },
    expiresAt: {
      type: Date,
      required: true,
      expires: 0
    },
    createdByIp: String,
    revokedAt: Date,
    revokedByIp: String
  },
  { timestamps: true }
);

export const RefreshToken = mongoose.model('RefreshToken', refreshTokenSchema);

// ROLE SCHEMA
const roleSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true
    },
    label: String,
    description: String,
    permissions: [String]
  },
  { timestamps: true }
);

export const Role = mongoose.model('Role', roleSchema);

// SETTING SCHEMA
const settingSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true
    },
    value: mongoose.Schema.Types.Mixed,
    mess: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Mess'
    }
  },
  { timestamps: true }
);

export const Setting = mongoose.model('Setting', settingSchema);
