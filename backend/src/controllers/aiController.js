import { asyncHandler } from '../utils/errorHandler.js';
import { generateTripItinerary } from '../services/aiService.js';
import { generateTravelResponse } from '../services/chatbotService.js';
import { parseTripRequest } from '../services/nlpService.js';
import { logger } from '../utils/logger.js';

export const chatWithAI = asyncHandler(async (req, res, next) => {
  const { messages } = req.body;

  try {
    const response = await generateTravelResponse(messages, { userId: req.userId });

    logger.info(`Chat response generated for user: ${req.userId}`);

    res.status(200).json({
      success: true,
      message: response,
    });
  } catch (error) {
    const msg = error?.message || String(error);
    if (msg.includes('OpenAI API key') || msg.includes('OpenAI')) {
      logger.error('AI configuration error:', msg);
      return res.status(503).json({ success: false, message: 'AI service is not configured. Please set OPENAI_API_KEY on the backend.' });
    }
    next(error);
  }
});

export const generateItinerary = asyncHandler(async (req, res, next) => {
  const { query, destination, budget, days, interests, travelStyle } = req.body;

  try {
    const tripData = query
      ? parseTripRequest(query)
      : {
          destination: destination || 'Goa',
          budget: budget || 5000,
          days: days || 3,
          interests: interests?.length ? interests : ['sightseeing', 'local food'],
          travelStyle: travelStyle || 'moderate',
        };

    const itinerary = await generateTripItinerary(tripData);

    logger.info(`AI itinerary generated for ${tripData.destination}`);

    res.status(200).json({
      success: true,
      itinerary,
      tripData,
    });
  } catch (error) {
    const msg = error?.message || String(error);
    if (msg.includes('OpenAI API key') || msg.includes('OpenAI')) {
      logger.error('AI configuration error:', msg);
      return res.status(503).json({ success: false, message: 'AI service is not configured. Please set OPENAI_API_KEY on the backend.' });
    }
    next(error);
  }
});
