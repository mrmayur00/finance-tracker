import { CategoryService } from '../services/CategoryService.js';
import { sendSuccess } from '../utils/apiResponse.js';

export class CategoryController {
  constructor(categoryService = new CategoryService()) {
    this.categoryService = categoryService;
  }

  getAll = async (req, res, next) => {
    try {
      const data = await this.categoryService.getAll(req.user.id, req.query);
      return sendSuccess(res, data, 'Categories retrieved successfully.');
    } catch (error) {
      return next(error);
    }
  };

  getById = async (req, res, next) => {
    try {
      const data = await this.categoryService.getById(req.user.id, req.params.id);
      return sendSuccess(res, data, 'Category retrieved successfully.');
    } catch (error) {
      return next(error);
    }
  };

  create = async (req, res, next) => {
    try {
      const data = await this.categoryService.create(req.user.id, req.body);
      return sendSuccess(res, data, 'Category created successfully.', 201);
    } catch (error) {
      return next(error);
    }
  };

  update = async (req, res, next) => {
    try {
      const data = await this.categoryService.update(req.user.id, req.params.id, req.body);
      return sendSuccess(res, data, 'Category updated successfully.');
    } catch (error) {
      return next(error);
    }
  };

  delete = async (req, res, next) => {
    try {
      await this.categoryService.delete(req.user.id, req.params.id);
      return sendSuccess(res, null, 'Category deleted successfully.');
    } catch (error) {
      return next(error);
    }
  };
}
