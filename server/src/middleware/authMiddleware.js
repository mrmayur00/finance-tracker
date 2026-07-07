import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { AppError } from '../utils/AppError.js';

export const protect = async (req, _res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;

    if (!token) {
      throw new AppError('Authentication token is required.', 401);
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);

    if (!user) {
      throw new AppError('User for this token no longer exists.', 401);
    }

    req.user = {
      id: user._id.toString(),
      name: user.name,
      email: user.email
    };

    return next();
  } catch (error) {
    return next(error.name === 'JsonWebTokenError' ? new AppError('Invalid token.', 401) : error);
  }
};
