import { StatsService } from '../services/StatsService.js';
import { sendSuccess } from '../utils/apiResponse.js';

export class StatsController {
  constructor(statsService = new StatsService()) {
    this.statsService = statsService;
  }

  summary = async (req, res, next) => {
    try {
      const data = await this.statsService.getSummary(req.user.id, req.query);
      return sendSuccess(res, data, 'Summary retrieved successfully.');
    } catch (error) {
      return next(error);
    }
  };

  byCategory = async (req, res, next) => {
    try {
      const data = await this.statsService.getByCategory(req.user.id, req.query);
      return sendSuccess(res, data, 'Category breakdown retrieved successfully.');
    } catch (error) {
      return next(error);
    }
  };

  trend = async (req, res, next) => {
    try {
      const data = await this.statsService.getTrend(req.user.id, req.query);
      return sendSuccess(res, data, 'Trend retrieved successfully.');
    } catch (error) {
      return next(error);
    }
  };
}
