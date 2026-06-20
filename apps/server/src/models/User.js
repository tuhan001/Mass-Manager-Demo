import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { roleValues, ROLES } from '../constants/roles.js';

const emergencyContactSchema = new mongoose.Schema(
  {
    name: String,
    phone: String,
    relation: String
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true
    },
    phone: {
      type: String,
      required: true,
      trim: true,
      index: true
    },
    passwordHash: {
      type: String,
      required: true,
      select: false
    },
    role: {
      type: String,
      enum: roleValues,
      default: ROLES.MEMBER,
      index: true
    },
    mess: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Mess',
      index: true
    },
    status: {
      type: String,
      enum: ['pending', 'active', 'suspended', 'archived'],
      default: 'active',
      index: true
    },
    avatar: {
      url: String,
      publicId: String
    },
    address: String,
    district: String,
    nid: String,
    occupation: String,
    joinedAt: {
      type: Date,
      default: Date.now
    },
    qrCodeDataUrl: String,
    emergencyContact: emergencyContactSchema,
    preferences: {
      theme: {
        type: String,
        enum: ['system', 'light', 'dark'],
        default: 'system'
      },
      emailNotifications: {
        type: Boolean,
        default: true
      },
      pushNotifications: {
        type: Boolean,
        default: true
      }
    },
    lastLoginAt: Date
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform(_doc, ret) {
        delete ret.passwordHash;
        delete ret.__v;
        return ret;
      }
    }
  }
);

userSchema.index({ mess: 1, role: 1, status: 1 });

userSchema.methods.comparePassword = function comparePassword(password) {
  return bcrypt.compare(password, this.passwordHash);
};

export const User = mongoose.model('User', userSchema);
