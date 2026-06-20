import mongoose from 'mongoose';

const noticeSchema = new mongoose.Schema(
  {
    mess: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Mess',
      index: true
    },
    title: {
      type: String,
      required: true,
      maxlength: 160
    },
    body: {
      type: String,
      required: true,
      maxlength: 4000
    },
    audience: {
      type: String,
      enum: ['all', 'managers', 'members'],
      default: 'all',
      index: true
    },
    priority: {
      type: String,
      enum: ['low', 'normal', 'high', 'urgent'],
      default: 'normal'
    },
    pinned: {
      type: Boolean,
      default: false
    },
    expiresAt: Date,
    attachments: [
      {
        name: String,
        url: String,
        publicId: String
      }
    ],
    publishedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  },
  { timestamps: true }
);

noticeSchema.index({ mess: 1, pinned: -1, createdAt: -1 });

export const Notice = mongoose.model('Notice', noticeSchema);
