import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import QRCode from 'qrcode';
import { env } from '../config/env.js';
import { ROLES } from '../constants/roles.js';
import { Mess } from '../models/Mess.js';
import { RefreshToken } from '../models/RefreshToken.js';
import { User } from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { hashToken, signAccessToken, signRefreshToken } from '../utils/tokens.js';

function cookieOptions() {
  return {
    httpOnly: true,
    secure: env.isProduction(),
    sameSite: env.isProduction() ? 'none' : 'lax',
    maxAge: 30 * 24 * 60 * 60 * 1000
  };
}

async function createSession(user, req) {
  const accessToken = signAccessToken(user);
  const record = new RefreshToken({
    user: user._id,
    tokenHash: 'pending',
    expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    createdByIp: req.ip
  });

  const refreshToken = signRefreshToken(user, record._id.toString());
  const decoded = jwt.decode(refreshToken);
  record.tokenHash = hashToken(refreshToken);
  record.expiresAt = new Date(decoded.exp * 1000);
  await record.save();

  return { accessToken, refreshToken };
}

function sendSession(res, user, tokens, statusCode = 200) {
  res.cookie('refreshToken', tokens.refreshToken, cookieOptions());
  return res.status(statusCode).json({
    success: true,
    data: {
      user,
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken
    }
  });
}

export const register = asyncHandler(async (req, res) => {
  const { name, email, phone, password, mess: messId, address, district } = req.body;
  const existing = await User.findOne({ email });
  if (existing) throw new ApiError(409, 'Email is already registered');

  const userCount = await User.estimatedDocumentCount();
  const role = userCount === 0 ? ROLES.SUPER_ADMIN : ROLES.MEMBER;
  const status = userCount === 0 || messId ? 'active' : 'pending';

  if (messId) {
    const mess = await Mess.findById(messId);
    if (!mess) throw new ApiError(404, 'Mess not found');
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await User.create({
    name,
    email,
    phone,
    passwordHash,
    role,
    mess: messId,
    status,
    address,
    district
  });

  user.qrCodeDataUrl = await QRCode.toDataURL(`mess-manager-bd:user:${user._id}`);
  await user.save();

  const tokens = await createSession(user, req);
  sendSession(res, user, tokens, 201);
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select('+passwordHash');

  if (!user || !(await user.comparePassword(password))) {
    throw new ApiError(401, 'Invalid email or password');
  }

  if (user.status !== 'active') {
    throw new ApiError(403, `Account is ${user.status}`);
  }

  user.lastLoginAt = new Date();
  await user.save();

  const tokens = await createSession(user, req);
  sendSession(res, user, tokens);
});

export const refresh = asyncHandler(async (req, res) => {
  const token = req.cookies.refreshToken || req.body.refreshToken;
  if (!token) throw new ApiError(401, 'Refresh token required');

  const payload = jwt.verify(token, env.jwtRefreshSecret);
  const tokenHash = hashToken(token);
  const record = await RefreshToken.findOne({
    _id: payload.tid,
    user: payload.sub,
    tokenHash,
    revokedAt: { $exists: false },
    expiresAt: { $gt: new Date() }
  });

  if (!record) throw new ApiError(401, 'Invalid refresh token');

  const user = await User.findById(payload.sub);
  if (!user || user.status !== 'active') throw new ApiError(401, 'Invalid user session');

  const tokens = await createSession(user, req);
  record.revokedAt = new Date();
  record.revokedByIp = req.ip;
  record.replacedByTokenHash = hashToken(tokens.refreshToken);
  await record.save();

  sendSession(res, user, tokens);
});

export const logout = asyncHandler(async (req, res) => {
  const token = req.cookies.refreshToken || req.body.refreshToken;
  if (token) {
    await RefreshToken.findOneAndUpdate(
      { tokenHash: hashToken(token) },
      { revokedAt: new Date(), revokedByIp: req.ip }
    );
  }

  res.clearCookie('refreshToken', cookieOptions());
  res.json({ success: true, message: 'Logged out successfully' });
});

export const me = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).populate('mess', 'name slug address logo settings');
  res.json({ success: true, data: user });
});
