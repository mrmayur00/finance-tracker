import { Router } from 'express';
import { AuthController } from '../controllers/AuthController.js';
import { loginValidator, registerValidator } from '../validators/authValidators.js';
import { validateRequest } from '../middleware/validateRequest.js';

const router = Router();
const controller = new AuthController();

router.post('/register', registerValidator, validateRequest, controller.register);
router.post('/login', loginValidator, validateRequest, controller.login);

export default router;
