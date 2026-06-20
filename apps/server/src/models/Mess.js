import mongoose from 'mongoose';

const messSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true
    },
    address: {
      line1: String,
      area: String,
      city: String,
      district: String,
      postalCode: String
    },
    contactPhone: String,
    logo: {
      url: String,
      publicId: String
    },
    manager: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      index: true
    },
    subscription: {
      plan: {
        type: String,
        enum: ['starter', 'professional', 'enterprise'],
        default: 'professional'
      },
      status: {
        type: String,
        enum: ['trial', 'active', 'past_due', 'cancelled'],
        default: 'trial'
      },
      trialEndsAt: Date,
      renewsAt: Date,
      monthlyFee: {
        type: Number,
        default: 0,
        min: 0
      }
    },
    settings: {
      currency: {
        type: String,
        default: 'BDT'
      },
      mealSlots: {
        breakfast: { type: Boolean, default: true },
        lunch: { type: Boolean, default: true },
        dinner: { type: Boolean, default: true }
      },
      utilitySplitMode: {
        type: String,
        enum: ['equal', 'meal_based', 'custom'],
        default: 'equal'
      },
      mealRatePrecision: {
        type: Number,
        default: 2,
        min: 0,
        max: 4
      },
      closingDay: {
        type: Number,
        default: 1,
        min: 1,
        max: 28
      }
    },
    status: {
      type: String,
      enum: ['active', 'inactive', 'archived'],
      default: 'active',
      index: true
    }
  },
  { timestamps: true }
);

messSchema.index({ 'address.district': 1, status: 1 });

export const Mess = mongoose.model('Mess', messSchema);
