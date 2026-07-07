import { Router } from 'express';
import { StatsController } from '../controllers/StatsController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validateRequest.js';
import { categoryStatsValidator, dateRangeValidator, trendValidator } from '../validators/statsValidators.js';

const router = Router();
const controller = new StatsController();

router.use(protect);

router.get('/summary', dateRangeValidator, validateRequest, controller.summary);
router.get('/by-category', categoryStatsValidator, validateRequest, controller.byCategory);
router.get('/trend', trendValidator, validateRequest, controller.trend);

export default router;
