import Expense from '../models/Expense.js';
import Trip from '../models/Trip.js';
import { asyncHandler } from '../utils/errorHandler.js';
import ErrorHandler from '../utils/errorHandler.js';
import { logger } from '../utils/logger.js';

export const addExpense = asyncHandler(async (req, res, next) => {
  const { tripId } = req.params;
  const { title, amount, category, description, date, paymentMethod } = req.body;

  // Verify trip ownership
  const trip = await Trip.findById(tripId);
  if (!trip) {
    return next(new ErrorHandler('Trip not found', 404));
  }

  if (trip.userId.toString() !== req.userId) {
    return next(new ErrorHandler('Unauthorized', 403));
  }

  const expense = await Expense.create({
    tripId,
    userId: req.userId,
    title,
    amount,
    category,
    description,
    date: date || Date.now(),
    paymentMethod,
  });

  // Update trip budget spent
  trip.budget.spent += amount;
  await trip.save();

  logger.info(`Expense added to trip ${tripId}: ${expense._id}`);

  res.status(201).json({
    success: true,
    message: 'Expense added successfully',
    expense,
  });
});

export const getTripExpenses = asyncHandler(async (req, res, next) => {
  const { tripId } = req.params;
  const { category } = req.query;

  const trip = await Trip.findById(tripId);
  if (!trip) {
    return next(new ErrorHandler('Trip not found', 404));
  }

  if (trip.userId.toString() !== req.userId && !trip.isPublic) {
    return next(new ErrorHandler('Unauthorized', 403));
  }

  const query = { tripId };
  if (category) query.category = category;

  const expenses = await Expense.find(query)
    .sort({ date: -1 });

  // Calculate statistics
  const stats = expenses.reduce((acc, exp) => {
    acc.total += exp.amount;
    acc.byCategory[exp.category] = (acc.byCategory[exp.category] || 0) + exp.amount;
    return acc;
  }, { total: 0, byCategory: {} });

  res.status(200).json({
    success: true,
    count: expenses.length,
    expenses,
    statistics: stats,
  });
});

export const updateExpense = asyncHandler(async (req, res, next) => {
  const { expenseId } = req.params;
  const { amount, title, category, description, paymentMethod } = req.body;

  let expense = await Expense.findById(expenseId);

  if (!expense) {
    return next(new ErrorHandler('Expense not found', 404));
  }

  if (expense.userId.toString() !== req.userId) {
    return next(new ErrorHandler('Unauthorized', 403));
  }

  // Update trip budget
  const trip = await Trip.findById(expense.tripId);
  if (trip) {
    trip.budget.spent = trip.budget.spent - expense.amount + (amount || expense.amount);
    await trip.save();
  }

  expense = await Expense.findByIdAndUpdate(
    expenseId,
    { amount, title, category, description, paymentMethod },
    { new: true, runValidators: true }
  );

  logger.info(`Expense updated: ${expenseId}`);

  res.status(200).json({
    success: true,
    message: 'Expense updated successfully',
    expense,
  });
});

export const deleteExpense = asyncHandler(async (req, res, next) => {
  const { expenseId } = req.params;

  const expense = await Expense.findById(expenseId);

  if (!expense) {
    return next(new ErrorHandler('Expense not found', 404));
  }

  if (expense.userId.toString() !== req.userId) {
    return next(new ErrorHandler('Unauthorized', 403));
  }

  // Update trip budget
  const trip = await Trip.findById(expense.tripId);
  if (trip) {
    trip.budget.spent = Math.max(0, trip.budget.spent - expense.amount);
    await trip.save();
  }

  await Expense.findByIdAndDelete(expenseId);

  logger.info(`Expense deleted: ${expenseId}`);

  res.status(200).json({
    success: true,
    message: 'Expense deleted successfully',
  });
});

export const getExpenseAnalytics = asyncHandler(async (req, res, next) => {
  const { tripId } = req.params;

  const trip = await Trip.findById(tripId);
  if (!trip) {
    return next(new ErrorHandler('Trip not found', 404));
  }

  if (trip.userId.toString() !== req.userId) {
    return next(new ErrorHandler('Unauthorized', 403));
  }

  const expenses = await Expense.find({ tripId });

  // Calculate analytics
  const analytics = {
    totalSpent: expenses.reduce((sum, exp) => sum + exp.amount, 0),
    budgetRemaining: trip.budget.total - expenses.reduce((sum, exp) => sum + exp.amount, 0),
    percentageUsed: (
      (expenses.reduce((sum, exp) => sum + exp.amount, 0) / trip.budget.total) *
      100
    ).toFixed(2),
    byCategory: {},
    dailyAverage: 0,
    byDate: {},
  };

  expenses.forEach((exp) => {
    const category = exp.category;
    analytics.byCategory[category] = (analytics.byCategory[category] || 0) + exp.amount;

    const date = exp.date.toISOString().split('T')[0];
    analytics.byDate[date] = (analytics.byDate[date] || 0) + exp.amount;
  });

  analytics.dailyAverage = (analytics.totalSpent / trip.days).toFixed(2);

  res.status(200).json({
    success: true,
    analytics,
  });
});
