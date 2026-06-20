import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { ROLES } from '../constants/roles.js';
import { User } from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const requireAuth = asyncHandler(async (req, _res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) throw new ApiError(401, 'Authentication required');

  const payload = jwt.verify(token, env.jwtAccessSecret);
  const user = await User.findById(payload.sub).select('-passwordHash');

  if (!user || user.status !== 'active') {
    throw new ApiError(401, 'Invalid or inactive user session');
  }

  req.user = user;
  next();
});

export const authorize =
  (...roles) =>
  (req, _res, next) => {
    if (!req.user) return next(new ApiError(401, 'Authentication required'));
    if (!roles.includes(req.user.role)) {
      return next(new ApiError(403, 'You do not have permission to access this resource'));
    }
    next();
  };

export function canManageMess(req, messId) {
  if (req.user.role === ROLES.SUPER_ADMIN) return true;
  return req.user.mess?.toString() === messId?.toString();
}
