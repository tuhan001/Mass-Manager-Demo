import mongoose from 'mongoose';
import { roleValues } from '../constants/roles.js';

const roleSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      enum: roleValues,
      required: true,
      unique: true
    },
    label: {
      type: String,
      required: true
    },
    description: String,
    permissions: {
      type: [String],
      default: []
    },
    system: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

export const Role = mongoose.model('Role', roleSchema);
