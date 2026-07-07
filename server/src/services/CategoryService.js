import { Category } from '../models/Category.js';
import { AppError } from '../utils/AppError.js';
import { buildPaginationMeta, getPagination } from '../utils/pagination.js';

export class CategoryService {
  buildVisibilityFilter(userId, extra = {}) {
    return {
      ...extra,
      $or: [{ userId }, { isDefault: true, userId: null }]
    };
  }

  async getAll(userId, query = {}) {
    const { page, limit, skip } = getPagination(query);
    const extra = {};
    if (query.type) extra.type = query.type;

    const filters = this.buildVisibilityFilter(userId, extra);

    const [categories, total] = await Promise.all([
      Category.find(filters).sort({ isDefault: -1, type: 1, name: 1 }).skip(skip).limit(limit),
      Category.countDocuments(filters)
    ]);

    return {
      items: categories,
      pagination: buildPaginationMeta(page, limit, total)
    };
  }

  async getById(userId, categoryId) {
    const category = await Category.findOne(this.buildVisibilityFilter(userId, { _id: categoryId }));
    if (!category) {
      throw new AppError('Category not found.', 404);
    }
    return category;
  }

  async create(userId, payload) {
    return Category.create({ ...payload, userId, isDefault: false });
  }

  async update(userId, categoryId, payload) {
    const category = await Category.findOneAndUpdate(
      { _id: categoryId, userId, isDefault: false },
      payload,
      { new: true, runValidators: true }
    );

    if (!category) {
      throw new AppError('Custom category not found or cannot be edited.', 404);
    }

    return category;
  }

  async delete(userId, categoryId) {
    const category = await Category.findOneAndDelete({ _id: categoryId, userId, isDefault: false });
    if (!category) {
      throw new AppError('Custom category not found or cannot be deleted.', 404);
    }
    return category;
  }
}
