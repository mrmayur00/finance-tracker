import { AuthService } from '../services/AuthService.js';
import { sendSuccess } from '../utils/apiResponse.js';

export class AuthController {
  constructor(authService = new AuthService()) {
    this.authService = authService;
  }

  register = async (req, res, next) => {
    try {
      const data = await this.authService.register(req.body);
      return sendSuccess(res, data, 'Account created successfully.', 201);
    } catch (error) {
      return next(error);
    }
  };

  login = async (req, res, next) => {
    try {
      const data = await this.authService.login(req.body);
      return sendSuccess(res, data, 'Logged in successfully.');
    } catch (error) {
      return next(error);
    }
  };
}
