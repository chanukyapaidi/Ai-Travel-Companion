import Trip from '../models/Trip.js';
import Expense from '../models/Expense.js';
import Favorite from '../models/Favorite.js';
import { asyncHandler } from '../utils/errorHandler.js';
import ErrorHandler from '../utils/errorHandler.js';
import { logger } from '../utils/logger.js';
import User from '../models/User.js';

export const getUserProfile = asyncHandler(async (req, res, next) => {
  const { userId } = req.params;

  const user = await User.findById(userId);

  if (!user) {
    return next(new ErrorHandler('User not found', 404));
  }

  // Get user stats
  const tripCount = await Trip.countDocuments({ userId });
  const totalExpenses = await Expense.aggregate([
    { $match: { userId: require('mongoose').Types.ObjectId(userId) } },
    { $group: { _id: null, total: { $sum: '$amount' } } },
  ]);

  const favoriteCount = await Favorite.countDocuments({ userId });

  res.status(200).json({
    success: true,
    user: {
      ...user.toObject(),
      stats: {
        trips: tripCount,
        totalExpenses: totalExpenses[0]?.total || 0,
        favorites: favoriteCount,
      },
    },
  });
});

export const updateUserPreferences = asyncHandler(async (req, res, next) => {
  const { travelPreferences } = req.body;

  const user = await User.findByIdAndUpdate(
    req.userId,
    { travelPreferences },
    { new: true, runValidators: true }
  );

  if (!user) {
    return next(new ErrorHandler('User not found', 404));
  }

  logger.info(`Travel preferences updated for user: ${req.userId}`);

  res.status(200).json({
    success: true,
    message: 'Preferences updated successfully',
    user,
  });
});

export const deleteAccount = asyncHandler(async (req, res, next) => {
  const { password } = req.body;

  const user = await User.findById(req.userId).select('+password');

  if (!user) {
    return next(new ErrorHandler('User not found', 404));
  }

  // Verify password
  const isPasswordValid = await user.matchPassword(password);
  if (!isPasswordValid) {
    return next(new ErrorHandler('Password is incorrect', 401));
  }

  // Delete user and associated data
  await User.findByIdAndDelete(req.userId);
  await Trip.deleteMany({ userId: req.userId });
  await Expense.deleteMany({ userId: req.userId });
  await Favorite.deleteMany({ userId: req.userId });

  logger.info(`Account deleted for user: ${req.userId}`);

  res.status(200).json({
    success: true,
    message: 'Account deleted successfully',
  });
});
