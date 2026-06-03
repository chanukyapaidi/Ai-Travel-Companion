import express from 'express';
import { authMiddleware } from '../middleware/auth.js';
import { expenseValidationRules, handleValidationErrors } from '../utils/validators.js';
import * as expenseController from '../controllers/expenseController.js';

const router = express.Router();

// Protected routes
router.post(
  '/:tripId/add',
  authMiddleware,
  expenseValidationRules(),
  handleValidationErrors,
  expenseController.addExpense
);

router.get('/:tripId', authMiddleware, expenseController.getTripExpenses);
router.put('/:expenseId', authMiddleware, expenseController.updateExpense);
router.delete('/:expenseId', authMiddleware, expenseController.deleteExpense);

router.get('/:tripId/analytics', authMiddleware, expenseController.getExpenseAnalytics);

export default router;
