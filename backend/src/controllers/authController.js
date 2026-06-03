import User from '../models/User.js';
import { generateToken } from '../utils/jwt.js';
import { asyncHandler } from '../utils/errorHandler.js';
import ErrorHandler from '../utils/errorHandler.js';
import { logger } from '../utils/logger.js';

export const register = asyncHandler(async (req, res, next) => {
  const { name, email, password } = req.body;

  // Check if user already exists
  let user = await User.findOne({ email });
  if (user) {
    return next(new ErrorHandler('Email already registered', 400));
  }

  
  // Create user
  user = await User.create({
    name,
    email,
    password,
  });

  // Remove password from response
  user.password = undefined;

  // Generate token
  const token = generateToken(user._id);

  logger.info(`User registered: ${email}`);

  res.status(201).json({
    success: true,
    message: 'User registered successfully',
    token,
    user,
  });
});

export const login = asyncHandler(async (req, res, next) => {
  console.log('[AuthController] Login route hit', req.method, req.originalUrl);
  console.log('[AuthController] Login body:', req.body);
  const { email, password } = req.body;

  // Find user and include password
  const user = await User.findOne({ email }).select('+password');

  if (!user) {
    return next(new ErrorHandler('Invalid credentials', 401));
  }

  // Check password
  const isPasswordValid = await user.matchPassword(password);
  if (!isPasswordValid) {
    return next(new ErrorHandler('Invalid credentials', 401));
  }

  // Remove password from response
  user.password = undefined;

  // Generate token
  const token = generateToken(user._id);

  logger.info(`User logged in: ${email}`);

  res.status(200).json({
    success: true,
    message: 'Logged in successfully',
    token,
    user,
  });
});

export const logout = asyncHandler(async (req, res) => {
  logger.info(`User logged out: ${req.userId}`);

  res.status(200).json({
    success: true,
    message: 'Logged out successfully',
  });
});

export const getCurrentUser = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.userId);

  if (!user) {
    return next(new ErrorHandler('User not found', 404));
  }

  res.status(200).json({
    success: true,
    user,
  });
});

export const updateProfile = asyncHandler(async (req, res, next) => {
  const { name, bio, profileImage, travelPreferences } = req.body;

  const user = await User.findByIdAndUpdate(
    req.userId,
    {
      name,
      bio,
      profileImage,
      travelPreferences,
    },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!user) {
    return next(new ErrorHandler('User not found', 404));
  }

  logger.info(`Profile updated for user: ${req.userId}`);

  res.status(200).json({
    success: true,
    message: 'Profile updated successfully',
    user,
  });
});

export const changePassword = asyncHandler(async (req, res, next) => {
  const { oldPassword, newPassword } = req.body;

  const user = await User.findById(req.userId).select('+password');

  if (!user) {
    return next(new ErrorHandler('User not found', 404));
  }

  // Check old password
  const isPasswordValid = await user.matchPassword(oldPassword);
  if (!isPasswordValid) {
    return next(new ErrorHandler('Old password is incorrect', 401));
  }

  // Update password
  user.password = newPassword;
  await user.save();

  logger.info(`Password changed for user: ${req.userId}`);

  res.status(200).json({
    success: true,
    message: 'Password changed successfully',
  });
});
