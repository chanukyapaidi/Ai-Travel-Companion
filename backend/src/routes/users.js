import express from 'express';
import { authMiddleware } from '../middleware/auth.js';
import * as userController from '../controllers/userController.js';

const router = express.Router();

// Protected routes
router.get('/profile/:userId', userController.getUserProfile);
router.put('/preferences', authMiddleware, userController.updateUserPreferences);
router.delete('/account', authMiddleware, userController.deleteAccount);

export default router;
