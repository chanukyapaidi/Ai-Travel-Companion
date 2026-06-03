import Trip from '../models/Trip.js';
import Expense from '../models/Expense.js';
import { asyncHandler } from '../utils/errorHandler.js';
import ErrorHandler from '../utils/errorHandler.js';
import { logger } from '../utils/logger.js';
import { generateTripItinerary, generateDestinationTips } from '../services/aiService.js';

export const createTrip = asyncHandler(async (req, res, next) => {
  const {
    destination,
    startDate,
    endDate,
    budget,
    travelStyle,
    interests,
    title,
    description,
    notes,
    travelers,
    days: requestedDays,
  } = req.body;

  const parsedBudget = typeof budget === 'number' ? budget : budget?.total ?? 0;
  const parsedDays = Number.isFinite(Number(requestedDays))
    ? Number(requestedDays)
    : Math.max(1, Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24)));
  const parsedInterests = Array.isArray(interests) && interests.length > 0
    ? interests
    : ['general'];

  const trip = await Trip.create({
    userId: req.userId,
    title: title || destination,
    destination,
    description: description || notes || '',
    notes: notes || description || '',
    startDate,
    endDate,
    days: parsedDays,
    budget: {
      total: parsedBudget,
      currency: budget?.currency || 'USD',
      spent: budget?.spent ?? 0,
    },
    travelers: Number(travelers) || 1,
    travelStyle,
    interests: parsedInterests,
  });

  logger.info(`Trip created: ${trip._id}`);

  res.status(201).json({
    success: true,
    message: 'Trip created successfully',
    trip,
  });
});

export const getUserTrips = asyncHandler(async (req, res, next) => {
  const { status } = req.query;

  const query = { userId: req.userId };
  if (status) query.status = status;

  const trips = await Trip.find(query)
    .sort({ createdAt: -1 })
    .limit(50);

  res.status(200).json({
    success: true,
    count: trips.length,
    trips,
  });
});

export const getTripById = asyncHandler(async (req, res, next) => {
  const trip = await Trip.findById(req.params.tripId);

  if (!trip) {
    return next(new ErrorHandler('Trip not found', 404));
  }

  if (trip.userId.toString() !== req.userId && !trip.isPublic) {
    return next(new ErrorHandler('Unauthorized', 403));
  }

  res.status(200).json({
    success: true,
    trip,
  });
});

export const updateTrip = asyncHandler(async (req, res, next) => {
  let trip = await Trip.findById(req.params.tripId);

  if (!trip) {
    return next(new ErrorHandler('Trip not found', 404));
  }

  if (trip.userId.toString() !== req.userId) {
    return next(new ErrorHandler('Unauthorized', 403));
  }

  trip = await Trip.findByIdAndUpdate(req.params.tripId, req.body, {
    new: true,
    runValidators: true,
  });

  logger.info(`Trip updated: ${trip._id}`);

  res.status(200).json({
    success: true,
    message: 'Trip updated successfully',
    trip,
  });
});

export const deleteTrip = asyncHandler(async (req, res, next) => {
  const trip = await Trip.findById(req.params.tripId);

  if (!trip) {
    return next(new ErrorHandler('Trip not found', 404));
  }

  if (trip.userId.toString() !== req.userId) {
    return next(new ErrorHandler('Unauthorized', 403));
  }

  await Trip.findByIdAndDelete(req.params.tripId);
  await Expense.deleteMany({ tripId: req.params.tripId });

  logger.info(`Trip deleted: ${req.params.tripId}`);

  res.status(200).json({
    success: true,
    message: 'Trip deleted successfully',
  });
});

export const generateAIItinerary = asyncHandler(async (req, res, next) => {
  const { tripId } = req.params;

  const trip = await Trip.findById(tripId);

  if (!trip) {
    return next(new ErrorHandler('Trip not found', 404));
  }

  if (trip.userId.toString() !== req.userId) {
    return next(new ErrorHandler('Unauthorized', 403));
  }

  try {
    const itinerary = await generateTripItinerary({
      destination: trip.destination,
      budget: trip.budget.total,
      days: trip.days,
      interests: trip.interests,
      travelStyle: trip.travelStyle,
    });

    // Clean the itinerary string in case the AI wrapped it in markdown code fences
    let cleanedItinerary = itinerary.trim();
    if (cleanedItinerary.startsWith('```')) {
      cleanedItinerary = cleanedItinerary
        .replace(/^```(?:json)?\n?/i, '')
        .replace(/\n?```$/i, '')
        .trim();
    }

    // Parse and update trip with AI-generated itinerary
    trip.itinerary = JSON.parse(cleanedItinerary);
    trip.aiGenerated = true;
    await trip.save();

    logger.info(`AI itinerary generated for trip: ${tripId}`);

    res.status(200).json({
      success: true,
      message: 'Itinerary generated successfully',
      trip,
    });
  } catch (error) {
    next(error);
  }
});

export const getTripDashboard = asyncHandler(async (req, res, next) => {
  const { tripId } = req.params;

  const trip = await Trip.findById(tripId);

  if (!trip) {
    return next(new ErrorHandler('Trip not found', 404));
  }

  if (trip.userId.toString() !== req.userId && !trip.isPublic) {
    return next(new ErrorHandler('Unauthorized', 403));
  }

  // Get expenses for this trip
  const expenses = await Expense.find({ tripId });
  const totalSpent = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  res.status(200).json({
    success: true,
    dashboard: {
      trip,
      expenses: {
        total: expenses.length,
        spent: totalSpent,
        remaining: trip.budget.total - totalSpent,
        percentageUsed: ((totalSpent / trip.budget.total) * 100).toFixed(2),
        byCategory: expenses.reduce((acc, exp) => {
          acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
          return acc;
        }, {}),
      },
    },
  });
});

export const shareTrip = asyncHandler(async (req, res, next) => {
  const trip = await Trip.findById(req.params.tripId);

  if (!trip) {
    return next(new ErrorHandler('Trip not found', 404));
  }

  if (trip.userId.toString() !== req.userId) {
    return next(new ErrorHandler('Unauthorized', 403));
  }

  trip.isPublic = !trip.isPublic;
  await trip.save();

  logger.info(`Trip sharing toggled: ${trip._id}`);

  res.status(200).json({
    success: true,
    message: `Trip is now ${trip.isPublic ? 'public' : 'private'}`,
    trip,
  });
});
