import mongoose from 'mongoose';

const complaintSchema = new mongoose.Schema(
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
    category: {
      type: String,
      enum: ['food', 'cleanliness', 'billing', 'roommate', 'maintenance', 'other'],
      default: 'other'
    },
    subject: {
      type: String,
      required: true,
      maxlength: 160
    },
    description: {
      type: String,
      required: true,
      maxlength: 4000
    },
    status: {
      type: String,
      enum: ['open', 'in_review', 'resolved', 'closed'],
      default: 'open',
      index: true
    },
    priority: {
      type: String,
      enum: ['low', 'normal', 'high', 'urgent'],
      default: 'normal'
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    resolution: String,
    resolvedAt: Date
  },
  { timestamps: true }
);

complaintSchema.index({ mess: 1, status: 1, priority: 1 });

export const Complaint = mongoose.model('Complaint', complaintSchema);
