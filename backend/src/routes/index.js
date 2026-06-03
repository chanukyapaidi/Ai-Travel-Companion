import express from 'express';
import { generalLimiter } from '../middleware/rateLimiter.js';

const router = express.Router();

// Health check
router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API is running',
    timestamp: new Date().toISOString(),
  });
});

// API info
router.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    name: 'AI Travel Companion API',
    version: '1.0.0',
    description: 'Backend API for AI-powered travel planning application',
    endpoints: {
      auth: '/api/auth',
      users: '/api/users',
      trips: '/api/trips',
      expenses: '/api/expenses',
      favorites: '/api/favorites',
      chatbot: '/api/chatbot',
      india: '/api/states & /api/destinations',
    },
  });
});

export default router;
