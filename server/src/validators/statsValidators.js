import { query } from 'express-validator';

export const dateRangeValidator = [
  query('startDate').optional().isISO8601().withMessage('Start date must be valid.'),
  query('endDate').optional().isISO8601().withMessage('End date must be valid.')
];

export const categoryStatsValidator = [
  ...dateRangeValidator,
  query('type').optional().isIn(['income', 'expense']).withMessage('Type must be income or expense.')
];

export const trendValidator = [
  query('year').optional().isInt({ min: 1970, max: 3000 }).withMessage('Year must be valid.')
];
