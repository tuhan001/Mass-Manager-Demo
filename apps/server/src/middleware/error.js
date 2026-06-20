import { ApiError } from '../utils/ApiError.js';

export function notFound(req, _res, next) {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`));
}

export function errorHandler(error, _req, res, _next) {
  const statusCode = error.statusCode || 500;
  const payload = {
    success: false,
    message: error.message || 'Internal server error'
  };

  if (error.details) payload.details = error.details;
  if (process.env.NODE_ENV !== 'production' && statusCode >= 500) {
    payload.stack = error.stack;
  }

  if (error.name === 'ZodError') {
    payload.message = 'Validation failed';
    payload.details = error.errors;
    return res.status(422).json(payload);
  }

  if (error.name === 'CastError') {
    return res.status(400).json({ success: false, message: 'Invalid resource identifier' });
  }

  if (error.code === 11000) {
    return res.status(409).json({
      success: false,
      message: 'Duplicate value already exists',
      details: error.keyValue
    });
  }

  res.status(statusCode).json(payload);
}
