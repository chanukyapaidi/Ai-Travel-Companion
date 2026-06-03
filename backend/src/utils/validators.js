import { body, validationResult } from 'express-validator';

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password) => {
  // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  return passwordRegex.test(password);
};

export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array().map((err) => ({
        field: err.param,
        message: err.msg,
      })),
    });
  }
  next();
};

// Validation chains
export const registerValidationRules = () => {
  return [
    body('name')
      .trim()
      .notEmpty()
      .withMessage('Name is required')
      .isLength({ min: 2 })
      .withMessage('Name must be at least 2 characters'),
    body('email')
      .trim()
      .isEmail()
      .withMessage('Valid email is required')
      .normalizeEmail(),
    body('password')
      .isLength({ min: 8 })
      .withMessage('Password must be at least 8 characters')
      .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
      .withMessage('Password must contain uppercase, lowercase, and number'),
    body('confirmPassword')
      .custom((value, { req }) => value === req.body.password)
      .withMessage('Passwords do not match'),
  ];
};

export const loginValidationRules = () => {
  return [
    body('email')
      .trim()
      .isEmail()
      .withMessage('Valid email is required')
      .normalizeEmail(),
    body('password')
      .notEmpty()
      .withMessage('Password is required'),
  ];
};

export const tripValidationRules = () => {
  return [
    body('destination')
      .trim()
      .notEmpty()
      .withMessage('Destination is required'),
    body('budget')
      .custom((value) => {
        if (typeof value === 'number') {
          return value >= 100;
        }

        if (value && typeof value === 'object' && typeof value.total === 'number') {
          return value.total >= 100;
        }

        return false;
      })
      .withMessage('Budget must be at least 100'),
    body('days')
      .optional({ values: 'falsy' })
      .isInt({ min: 1, max: 90 })
      .withMessage('Days must be between 1 and 90'),
    body('interests')
      .optional()
      .isArray()
      .withMessage('Interests must be an array'),
    body('travelStyle')
      .isIn(['budget', 'moderate', 'luxury'])
      .withMessage('Invalid travel style'),
  ];
};

export const expenseValidationRules = () => {
  return [
    body('title')
      .trim()
      .notEmpty()
      .withMessage('Title is required'),
    body('amount')
      .isFloat({ min: 0.01 })
      .withMessage('Amount must be greater than 0'),
    body('category')
      .isIn(['accommodation', 'food', 'transport', 'activities', 'shopping', 'other'])
      .withMessage('Invalid category'),
  ];
};
