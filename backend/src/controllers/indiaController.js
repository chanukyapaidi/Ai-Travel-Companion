import State from '../models/State.js';
import IndiaDestination from '../models/IndiaDestination.js';
import { asyncHandler } from '../utils/errorHandler.js';
import ErrorHandler from '../utils/errorHandler.js';

export const getStates = asyncHandler(async (req, res) => {
  const states = await State.find().sort({ name: 1 });
  res.status(200).json({ success: true, states });
});

export const getStateByCode = asyncHandler(async (req, res, next) => {
  const { code } = req.params;
  const state = await State.findOne({ code: code.toUpperCase() });
  if (!state) {
    return next(new ErrorHandler('State not found', 404));
  }
  const destinations = await IndiaDestination.find({ state: state.name }).limit(20);
  res.status(200).json({ success: true, state, destinations });
});

export const getDestinations = asyncHandler(async (req, res) => {
  const { state, category, tag } = req.query;
  const filter = {};

  if (state) {
    filter.state = state.toString();
  }
  if (category) {
    filter.category = category.toString();
  }
  if (tag) {
    filter.tags = { $in: [tag.toString().toLowerCase()] };
  }

  const destinations = await IndiaDestination.find(filter).sort({ name: 1 });
  res.status(200).json({ success: true, destinations });
});

export const getDestinationById = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const destination = await IndiaDestination.findById(id);
  if (!destination) {
    return next(new ErrorHandler('Destination not found', 404));
  }
  res.status(200).json({ success: true, destination });
});

export const searchDestinations = asyncHandler(async (req, res) => {
  const { query, state, category } = req.query;
  const filter = {};

  if (state) {
    filter.state = state.toString();
  }
  if (category) {
    filter.category = category.toString();
  }

  if (query) {
    const search = query.toString().trim();
    filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { city: { $regex: search, $options: 'i' } },
      { state: { $regex: search, $options: 'i' } },
      { category: { $regex: search, $options: 'i' } },
      { tags: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
    ];
  }

  const destinations = await IndiaDestination.find(filter).sort({ name: 1 }).limit(80);
  res.status(200).json({ success: true, destinations });
});
