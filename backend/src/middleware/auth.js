import { verifyToken } from '../utils/jwt.js';
import ErrorHandler from '../utils/errorHandler.js';

export const authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');

    if (!token) {
      throw new ErrorHandler('No token provided', 401);
    }

    const decoded = verifyToken(token);
    req.userId = decoded.id;
    next();
  } catch (error) {
    next(error);
  }
};

export const optionalAuth = (req, res, next) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');

    if (token) {
      const decoded = verifyToken(token);
      req.userId = decoded.id;
    }

    next();
  } catch (error) {
    // Continue without authentication
    next();
  }
};
