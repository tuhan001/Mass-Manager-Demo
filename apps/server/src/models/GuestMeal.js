import mongoose from 'mongoose';

const guestMealSchema = new mongoose.Schema(
  {
    mess: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Mess',
      required: true,
      index: true
    },
    hostMember: {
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
    mealSlot: {
      type: String,
      enum: ['breakfast', 'lunch', 'dinner'],
      required: true
    },
    count: {
      type: Number,
      required: true,
      min: 1,
      max: 20
    },
    rateOverride: {
      type: Number,
      min: 0
    },
    amount: {
      type: Number,
      default: 0,
      min: 0
    },
    note: String,
    enteredBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  },
  { timestamps: true }
);

guestMealSchema.index({ mess: 1, date: 1, hostMember: 1 });

export const GuestMeal = mongoose.model('GuestMeal', guestMealSchema);
