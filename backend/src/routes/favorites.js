import express from 'express';
import { authMiddleware } from '../middleware/auth.js';
import * as favoriteController from '../controllers/favoriteController.js';

const router = express.Router();

// Protected routes
router.post('/', authMiddleware, favoriteController.addFavorite);
router.get('/', authMiddleware, favoriteController.getUserFavorites);
router.get('/destination/:destination', authMiddleware, favoriteController.getFavoritesByDestination);
router.delete('/:favoriteId', authMiddleware, favoriteController.removeFavorite);
router.put('/:favoriteId', authMiddleware, favoriteController.updateFavorite);

export default router;
