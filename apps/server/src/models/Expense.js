import mongoose from 'mongoose';

const expenseItemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    quantity: {
      type: Number,
      default: 1,
      min: 0
    },
    unit: String,
    unitPrice: {
      type: Number,
      default: 0,
      min: 0
    },
    total: {
      type: Number,
      default: 0,
      min: 0
    }
  },
  { _id: false }
);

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
    month: {
      type: String,
      required: true,
      index: true
    },
    category: {
      type: String,
      enum: ['bazaar', 'grocery', 'fish_meat', 'vegetable', 'utility', 'rent', 'salary', 'maintenance', 'other'],
      default: 'bazaar',
      index: true
    },
    amount: {
      type: Number,
      required: true,
      min: 0
    },
    vendor: String,
    description: String,
    items: [expenseItemSchema],
    receipt: {
      url: String,
      publicId: String
    },
    paidBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  },
  { timestamps: true }
);

expenseSchema.index({ mess: 1, month: 1, category: 1 });

export const Expense = mongoose.model('Expense', expenseSchema);
