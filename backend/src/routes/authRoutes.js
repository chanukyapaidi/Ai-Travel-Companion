import express from 'express';
import { registerValidationRules, loginValidationRules, handleValidationErrors } from '../utils/validators.js';
import { authLimiter } from '../middleware/rateLimiter.js';
import * as authController from '../controllers/authController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.post(
  '/register',
  authLimiter,
  registerValidationRules(),
  handleValidationErrors,
  authController.register
);

router.post(
  '/login',
  authLimiter,
  loginValidationRules(),
  handleValidationErrors,
  authController.login
);

// Protected routes
router.post('/logout', authMiddleware, authController.logout);
router.get('/me', authMiddleware, authController.getCurrentUser);
router.put('/profile', authMiddleware, authController.updateProfile);
router.put('/change-password', authMiddleware, authController.changePassword);

export default router;
