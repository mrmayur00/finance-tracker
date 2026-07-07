import mongoose from 'mongoose';
import { Transaction } from '../models/Transaction.js';
import { AppError } from '../utils/AppError.js';
import { buildPaginationMeta, getPagination } from '../utils/pagination.js';

export class TransactionService {
  buildFilters(userId, query = {}) {
    const filters = { userId: new mongoose.Types.ObjectId(userId) };

    if (query.type) filters.type = query.type;
    if (query.category) filters.category = query.category;
    if (query.search) filters.description = { $regex: query.search, $options: 'i' };

    if (query.startDate || query.endDate) {
      filters.date = {};
      if (query.startDate) filters.date.$gte = new Date(query.startDate);
      if (query.endDate) filters.date.$lte = new Date(query.endDate);
    }

    return filters;
  }

  async getAll(userId, query = {}) {
    const { page, limit, skip } = getPagination(query);
    const filters = this.buildFilters(userId, query);

    const [transactions, total] = await Promise.all([
      Transaction.find(filters).sort({ date: -1, createdAt: -1 }).skip(skip).limit(limit),
      Transaction.countDocuments(filters)
    ]);

    return {
      items: transactions,
      pagination: buildPaginationMeta(page, limit, total)
    };
  }

  async getById(userId, transactionId) {
    const transaction = await Transaction.findOne({ _id: transactionId, userId });
    if (!transaction) {
      throw new AppError('Transaction not found.', 404);
    }
    return transaction;
  }

  async create(userId, payload) {
    return Transaction.create({ ...payload, userId });
  }

  async update(userId, transactionId, payload) {
    const transaction = await Transaction.findOneAndUpdate(
      { _id: transactionId, userId },
      payload,
      { new: true, runValidators: true }
    );

    if (!transaction) {
      throw new AppError('Transaction not found.', 404);
    }

    return transaction;
  }

  async delete(userId, transactionId) {
    const transaction = await Transaction.findOneAndDelete({ _id: transactionId, userId });
    if (!transaction) {
      throw new AppError('Transaction not found.', 404);
    }
    return transaction;
  }
}
