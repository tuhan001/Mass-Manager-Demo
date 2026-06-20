import mongoose from 'mongoose';

const mealSlotSchema = new mongoose.Schema(
  {
    enabled: {
      type: Boolean,
      default: true
    },
    count: {
      type: Number,
      default: 1,
      min: 0,
      max: 10
    },
    note: String
  },
  { _id: false }
);

const mealSchema = new mongoose.Schema(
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
    breakfast: mealSlotSchema,
    lunch: mealSlotSchema,
    dinner: mealSlotSchema,
    status: {
      type: String,
      enum: ['draft', 'confirmed', 'locked'],
      default: 'confirmed'
    },
    enteredBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

mealSchema.index({ mess: 1, member: 1, date: 1 }, { unique: true });

mealSchema.virtual('totalMeals').get(function totalMeals() {
  return ['breakfast', 'lunch', 'dinner'].reduce((sum, slot) => {
    const item = this[slot];
    return sum + (item?.enabled ? Number(item.count || 0) : 0);
  }, 0);
});

export const Meal = mongoose.model('Meal', mealSchema);
