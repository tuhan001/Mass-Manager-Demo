import mongoose from 'mongoose';

const reportSchema = new mongoose.Schema(
  {
    mess: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Mess',
      index: true
    },
    type: {
      type: String,
      enum: ['daily', 'weekly', 'monthly', 'expense', 'payment', 'member'],
      required: true,
      index: true
    },
    period: {
      start: Date,
      end: Date,
      month: String
    },
    data: {
      type: mongoose.Schema.Types.Mixed,
      default: {}
    },
    file: {
      url: String,
      publicId: String,
      mimeType: String
    },
    generatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  },
  { timestamps: true }
);

reportSchema.index({ mess: 1, type: 1, createdAt: -1 });

export const Report = mongoose.model('Report', reportSchema);
