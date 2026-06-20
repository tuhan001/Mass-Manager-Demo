import mongoose from 'mongoose';

const settingSchema = new mongoose.Schema(
  {
    scope: {
      type: String,
      enum: ['global', 'mess', 'user'],
      default: 'global',
      index: true
    },
    mess: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Mess',
      index: true
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      index: true
    },
    key: {
      type: String,
      required: true,
      trim: true,
      index: true
    },
    value: {
      type: mongoose.Schema.Types.Mixed,
      default: {}
    },
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  },
  { timestamps: true }
);

settingSchema.index({ scope: 1, mess: 1, user: 1, key: 1 }, { unique: true });

export const Setting = mongoose.model('Setting', settingSchema);
