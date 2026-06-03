import express from 'express';
import { authMiddleware } from '../middleware/auth.js';
import { tripValidationRules, handleValidationErrors } from '../utils/validators.js';
import * as tripController from '../controllers/tripController.js';

const router = express.Router();

// Protected routes
router.post(
  '/create',
  authMiddleware,
  tripValidationRules(),
  handleValidationErrors,
  tripController.createTrip
);

router.post(
  '/',
  authMiddleware,
  tripValidationRules(),
  handleValidationErrors,
  tripController.createTrip
);

router.get('/', authMiddleware, tripController.getUserTrips);
router.get('/:tripId', authMiddleware, tripController.getTripById);
router.put('/:tripId', authMiddleware, tripController.updateTrip);
router.delete('/:tripId', authMiddleware, tripController.deleteTrip);

router.post('/:tripId/generate-itinerary', authMiddleware, tripController.generateAIItinerary);
router.get('/:tripId/dashboard', authMiddleware, tripController.getTripDashboard);
router.patch('/:tripId/share', authMiddleware, tripController.shareTrip);

export default router;
