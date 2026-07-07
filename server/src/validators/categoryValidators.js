import { body, param, query } from 'express-validator';

export const categoryIdParamValidator = [param('id').isMongoId().withMessage('A valid id is required.')];

export const listCategoryValidator = [
  query('type').optional().isIn(['income', 'expense']).withMessage('Type must be income or expense.'),
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive number.'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100.')
];

export const createCategoryValidator = [
  body('name').trim().notEmpty().withMessage('Name is required.').isLength({ max: 60 }).withMessage('Name is too long.'),
  body('type').isIn(['income', 'expense']).withMessage('Type must be income or expense.'),
  body('icon').optional().trim().isLength({ max: 40 }).withMessage('Icon is too long.'),
  body('color').optional().matches(/^#([0-9A-F]{3}){1,2}$/i).withMessage('Color must be a hex value.')
];

export const updateCategoryValidator = [
  ...categoryIdParamValidator,
  body('name').optional().trim().notEmpty().withMessage('Name cannot be empty.').isLength({ max: 60 }).withMessage('Name is too long.'),
  body('type').optional().isIn(['income', 'expense']).withMessage('Type must be income or expense.'),
  body('icon').optional().trim().isLength({ max: 40 }).withMessage('Icon is too long.'),
  body('color').optional().matches(/^#([0-9A-F]{3}){1,2}$/i).withMessage('Color must be a hex value.')
];
