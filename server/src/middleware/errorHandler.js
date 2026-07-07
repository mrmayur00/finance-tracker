import mongoose from 'mongoose';
import { sendError } from '../utils/apiResponse.js';

export const notFound = (req, _res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
};

export const errorHandler = (error, _req, res, _next) => {
  let statusCode = error.statusCode || 500;
  let message = error.message || 'Internal server error.';

  if (error instanceof mongoose.Error.CastError) {
    statusCode = 400;
    message = 'Invalid resource identifier.';
  }

  if (error.code === 11000) {
    statusCode = 409;
    message = 'Duplicate record. Please use a different value.';
  }

  if (error.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(error.errors).map((item) => item.message).join(', ');
  }

  if (process.env.NODE_ENV !== 'production') {
    console.error(error);
  }

  return sendError(res, message, statusCode);
};
