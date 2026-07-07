import { TransactionService } from '../services/TransactionService.js';
import { sendSuccess } from '../utils/apiResponse.js';

export class TransactionController {
  constructor(transactionService = new TransactionService()) {
    this.transactionService = transactionService;
  }

  getAll = async (req, res, next) => {
    try {
      const data = await this.transactionService.getAll(req.user.id, req.query);
      return sendSuccess(res, data, 'Transactions retrieved successfully.');
    } catch (error) {
      return next(error);
    }
  };

  getById = async (req, res, next) => {
    try {
      const data = await this.transactionService.getById(req.user.id, req.params.id);
      return sendSuccess(res, data, 'Transaction retrieved successfully.');
    } catch (error) {
      return next(error);
    }
  };

  create = async (req, res, next) => {
    try {
      const data = await this.transactionService.create(req.user.id, req.body);
      return sendSuccess(res, data, 'Transaction created successfully.', 201);
    } catch (error) {
      return next(error);
    }
  };

  update = async (req, res, next) => {
    try {
      const data = await this.transactionService.update(req.user.id, req.params.id, req.body);
      return sendSuccess(res, data, 'Transaction updated successfully.');
    } catch (error) {
      return next(error);
    }
  };

  delete = async (req, res, next) => {
    try {
      await this.transactionService.delete(req.user.id, req.params.id);
      return sendSuccess(res, null, 'Transaction deleted successfully.');
    } catch (error) {
      return next(error);
    }
  };
}
