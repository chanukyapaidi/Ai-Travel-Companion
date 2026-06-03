import { asyncHandler } from '../utils/errorHandler.js';
import { generateDestinationTips, generatePackingList, generateVisaAdvice } from '../services/aiService.js';
import { generateTravelResponse } from '../services/chatbotService.js';
import { logger } from '../utils/logger.js';

export const chatWithAI = asyncHandler(async (req, res, next) => {
  const { messages } = req.body;

  try {
    const response = await generateTravelResponse(messages, { userId: req.userId });

    logger.info(`Chat response generated for user: ${req.userId}`);
    logger.debug('Final chat API response payload:', response);

    res.status(200).json({
      success: true,
      message: response,
    });
  } catch (error) {
    // Provide clearer response when AI key is not configured
    const msg = error?.message || String(error);
    if (msg.includes('OpenAI API key') || msg.includes('OpenAI')) {
      logger.error('AI configuration error:', msg);
      return res.status(503).json({ success: false, message: 'AI service is not configured. Please set OPENAI_API_KEY on the backend.' });
    }

    next(error);
  }
});

export const getDestinationTips = asyncHandler(async (req, res, next) => {
  const { destination } = req.params;

  try {
    const tips = await generateDestinationTips(destination);

    logger.info(`Tips generated for destination: ${destination}`);

    res.status(200).json({
      success: true,
      destination,
      tips,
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

export const generatePackingListAI = asyncHandler(async (req, res, next) => {
  const { destination, days, season } = req.body;

  try {
    const packingList = await generatePackingList(destination, days, season);

    logger.info(`Packing list generated for ${destination}`);

    res.status(200).json({
      success: true,
      destination,
      packingList,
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

export const getVisaAdvice = asyncHandler(async (req, res, next) => {
  const { nationality, destination } = req.body;

  try {
    const advice = await generateVisaAdvice(nationality, destination);

    logger.info(`Visa advice generated for ${nationality} to ${destination}`);

    res.status(200).json({
      success: true,
      nationality,
      destination,
      advice,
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
