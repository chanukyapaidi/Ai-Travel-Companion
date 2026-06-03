import express from 'express';
import * as indiaController from '../controllers/indiaController.js';

const router = express.Router();

router.get('/states', indiaController.getStates);
router.get('/states/:code', indiaController.getStateByCode);
router.get('/destinations/search', indiaController.searchDestinations);
router.get('/destinations', indiaController.getDestinations);
router.get('/destinations/:id', indiaController.getDestinationById);

export default router;
