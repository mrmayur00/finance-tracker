import mongoose from 'mongoose';
import { Transaction } from '../models/Transaction.js';

export class StatsService {
  buildDateMatch(query = {}) {
    const match = {};
    if (query.startDate || query.endDate) {
      match.date = {};
      if (query.startDate) match.date.$gte = new Date(query.startDate);
      if (query.endDate) match.date.$lte = new Date(query.endDate);
    }
    return match;
  }

  async getSummary(userId, query = {}) {
    const grouped = await Transaction.aggregate([
      {
        $match: {
          userId: new mongoose.Types.ObjectId(userId),
          ...this.buildDateMatch(query)
        }
      },
      {
        $group: {
          _id: '$type',
          total: { $sum: '$amount' }
        }
      }
    ]);

    const totals = grouped.reduce(
      (acc, item) => ({ ...acc, [item._id]: item.total }),
      { income: 0, expense: 0 }
    );

    return {
      totalIncome: totals.income,
      totalExpense: totals.expense,
      netBalance: totals.income - totals.expense
    };
  }

  async getByCategory(userId, query = {}) {
    return Transaction.aggregate([
      {
        $match: {
          userId: new mongoose.Types.ObjectId(userId),
          type: query.type || 'expense',
          ...this.buildDateMatch(query)
        }
      },
      {
        $group: {
          _id: '$category',
          total: { $sum: '$amount' },
          count: { $sum: 1 }
        }
      },
      { $sort: { total: -1 } },
      {
        $project: {
          _id: 0,
          category: '$_id',
          total: 1,
          count: 1
        }
      }
    ]);
  }

  async getTrend(userId, query = {}) {
    const year = Number.parseInt(query.year, 10) || new Date().getFullYear();
    const start = new Date(Date.UTC(year, 0, 1));
    const end = new Date(Date.UTC(year + 1, 0, 1));

    const data = await Transaction.aggregate([
      {
        $match: {
          userId: new mongoose.Types.ObjectId(userId),
          date: { $gte: start, $lt: end }
        }
      },
      {
        $group: {
          _id: {
            month: { $month: '$date' },
            type: '$type'
          },
          total: { $sum: '$amount' }
        }
      },
      { $sort: { '_id.month': 1 } }
    ]);

    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return monthNames.map((month, index) => {
      const monthNumber = index + 1;
      const income = data.find((item) => item._id.month === monthNumber && item._id.type === 'income')?.total || 0;
      const expense = data.find((item) => item._id.month === monthNumber && item._id.type === 'expense')?.total || 0;
      return { month, income, expense };
    });
  }
}
