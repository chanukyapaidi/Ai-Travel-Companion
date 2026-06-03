import express from 'express';
import { authMiddleware } from '../middleware/auth.js';
import { aiLimiter } from '../middleware/rateLimiter.js';
import * as chatbotController from '../controllers/chatbotController.js';

const router = express.Router();

// Protected routes with AI rate limiting
router.post('/chat', authMiddleware, aiLimiter, chatbotController.chatWithAI);
router.get('/destination-tips/:destination', authMiddleware, aiLimiter, chatbotController.getDestinationTips);
router.post('/packing-list', authMiddleware, aiLimiter, chatbotController.generatePackingListAI);
router.post('/visa-advice', authMiddleware, aiLimiter, chatbotController.getVisaAdvice);

export default router;
