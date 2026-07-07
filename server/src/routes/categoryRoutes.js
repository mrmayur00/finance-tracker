import { Router } from 'express';
import { CategoryController } from '../controllers/CategoryController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validateRequest.js';
import {
  categoryIdParamValidator,
  createCategoryValidator,
  listCategoryValidator,
  updateCategoryValidator
} from '../validators/categoryValidators.js';

const router = Router();
const controller = new CategoryController();

router.use(protect);

router
  .route('/')
  .get(listCategoryValidator, validateRequest, controller.getAll)
  .post(createCategoryValidator, validateRequest, controller.create);

router
  .route('/:id')
  .get(categoryIdParamValidator, validateRequest, controller.getById)
  .put(updateCategoryValidator, validateRequest, controller.update)
  .delete(categoryIdParamValidator, validateRequest, controller.delete);

export default router;
