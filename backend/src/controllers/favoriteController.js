import Favorite from '../models/Favorite.js';
import { asyncHandler } from '../utils/errorHandler.js';
import ErrorHandler from '../utils/errorHandler.js';
import { logger } from '../utils/logger.js';

export const addFavorite = asyncHandler(async (req, res, next) => {
  const { destination, type, name, address, rating, imageUrl, bookingUrl, notes } = req.body;

  // Check if already favorited
  const existing = await Favorite.findOne({
    userId: req.userId,
    destination,
    name,
    type,
  });

  if (existing) {
    return next(new ErrorHandler('Already favorited', 400));
  }

  const favorite = await Favorite.create({
    userId: req.userId,
    destination,
    type,
    name,
    address,
    rating,
    imageUrl,
    bookingUrl,
    notes,
  });

  logger.info(`Favorite added by user: ${req.userId}`);

  res.status(201).json({
    success: true,
    message: 'Added to favorites',
    favorite,
  });
});

export const getUserFavorites = asyncHandler(async (req, res, next) => {
  const { destination, type } = req.query;

  const query = { userId: req.userId };
  if (destination) query.destination = destination;
  if (type) query.type = type;

  const favorites = await Favorite.find(query)
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: favorites.length,
    favorites,
  });
});

export const getFavoritesByDestination = asyncHandler(async (req, res, next) => {
  const { destination } = req.params;

  const favorites = await Favorite.find({
    userId: req.userId,
    destination,
  })
    .sort({ type: 1, rating: -1 });

  const grouped = {
    accommodation: [],
    restaurant: [],
    attraction: [],
    destination: [],
  };

  favorites.forEach((fav) => {
    grouped[fav.type].push(fav);
  });

  res.status(200).json({
    success: true,
    destination,
    favorites: grouped,
  });
});

export const removeFavorite = asyncHandler(async (req, res, next) => {
  const { favoriteId } = req.params;

  const favorite = await Favorite.findById(favoriteId);

  if (!favorite) {
    return next(new ErrorHandler('Favorite not found', 404));
  }

  if (favorite.userId.toString() !== req.userId) {
    return next(new ErrorHandler('Unauthorized', 403));
  }

  await Favorite.findByIdAndDelete(favoriteId);

  logger.info(`Favorite removed by user: ${req.userId}`);

  res.status(200).json({
    success: true,
    message: 'Removed from favorites',
  });
});

export const updateFavorite = asyncHandler(async (req, res, next) => {
  const { favoriteId } = req.params;
  const { notes, visited, visitedDate } = req.body;

  let favorite = await Favorite.findById(favoriteId);

  if (!favorite) {
    return next(new ErrorHandler('Favorite not found', 404));
  }

  if (favorite.userId.toString() !== req.userId) {
    return next(new ErrorHandler('Unauthorized', 403));
  }

  favorite = await Favorite.findByIdAndUpdate(
    favoriteId,
    { notes, visited, visitedDate },
    { new: true, runValidators: true }
  );

  logger.info(`Favorite updated: ${favoriteId}`);

  res.status(200).json({
    success: true,
    message: 'Favorite updated',
    favorite,
  });
});
