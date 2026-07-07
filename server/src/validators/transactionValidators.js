import { body, param, query } from 'express-validator';

const typeRule = (field) => field.isIn(['income', 'expense']).withMessage('Type must be income or expense.');

export const idParamValidator = [param('id').isMongoId().withMessage('A valid id is required.')];

export const listTransactionValidator = [
  query('type').optional().isIn(['income', 'expense']).withMessage('Type must be income or expense.'),
  query('startDate').optional().isISO8601().withMessage('Start date must be a valid date.'),
  query('endDate').optional().isISO8601().withMessage('End date must be a valid date.'),
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive number.'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100.')
];

export const createTransactionValidator = [
  typeRule(body('type')),
  body('amount').isFloat({ gt: 0 }).withMessage('Amount must be greater than zero.'),
  body('category').trim().notEmpty().withMessage('Category is required.'),
  body('description').optional().trim().isLength({ max: 240 }).withMessage('Description is too long.'),
  body('date').isISO8601().withMessage('A valid date is required.')
];

export const updateTransactionValidator = [
  ...idParamValidator,
  body('type').optional().isIn(['income', 'expense']).withMessage('Type must be income or expense.'),
  body('amount').optional().isFloat({ gt: 0 }).withMessage('Amount must be greater than zero.'),
  body('category').optional().trim().notEmpty().withMessage('Category cannot be empty.'),
  body('description').optional().trim().isLength({ max: 240 }).withMessage('Description is too long.'),
  body('date').optional().isISO8601().withMessage('Date must be valid.')
];
