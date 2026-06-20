import mongoose from 'mongoose';

const allocationSchema = new mongoose.Schema(
  {
    member: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    amount: {
      type: Number,
      min: 0,
      default: 0
    }
  },
  { _id: false }
);

const utilityBillSchema = new mongoose.Schema(
  {
    mess: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Mess',
      required: true,
      index: true
    },
    billingMonth: {
      type: String,
      required: true,
      index: true
    },
    type: {
      type: String,
      enum: ['electricity', 'gas', 'water', 'internet', 'rent', 'cleaner', 'security', 'other'],
      required: true,
      index: true
    },
    amount: {
      type: Number,
      required: true,
      min: 0
    },
    dueDate: Date,
    paidDate: Date,
    status: {
      type: String,
      enum: ['pending', 'paid', 'overdue'],
      default: 'pending'
    },
    splitMode: {
      type: String,
      enum: ['equal', 'meal_based', 'custom'],
      default: 'equal'
    },
    allocations: [allocationSchema],
    attachment: {
      url: String,
      publicId: String
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  },
  { timestamps: true }
);

utilityBillSchema.index({ mess: 1, billingMonth: 1, type: 1 }, { unique: true });

export const UtilityBill = mongoose.model('UtilityBill', utilityBillSchema);
