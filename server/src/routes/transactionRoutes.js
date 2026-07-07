import { Router } from 'express';
import { TransactionController } from '../controllers/TransactionController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validateRequest.js';
import {
  createTransactionValidator,
  idParamValidator,
  listTransactionValidator,
  updateTransactionValidator
} from '../validators/transactionValidators.js';

const router = Router();
const controller = new TransactionController();

router.use(protect);

router
  .route('/')
  .get(listTransactionValidator, validateRequest, controller.getAll)
  .post(createTransactionValidator, validateRequest, controller.create);

router
  .route('/:id')
  .get(idParamValidator, validateRequest, controller.getById)
  .put(updateTransactionValidator, validateRequest, controller.update)
  .delete(idParamValidator, validateRequest, controller.delete);

export default router;
