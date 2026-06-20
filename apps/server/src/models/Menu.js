import mongoose from 'mongoose';

const menuSlotSchema = new mongoose.Schema(
  {
    items: {
      type: [String],
      default: []
    },
    note: String
  },
  { _id: false }
);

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
      index: true
    },
    breakfast: menuSlotSchema,
    lunch: menuSlotSchema,
    dinner: menuSlotSchema,
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  },
  { timestamps: true }
);

menuSchema.index({ mess: 1, date: 1 }, { unique: true });

export const Menu = mongoose.model('Menu', menuSchema);
