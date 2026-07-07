import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { Category } from '../models/Category.js';
import { Transaction } from '../models/Transaction.js';
import { User } from '../models/User.js';
import { defaultCategories } from './defaultCategories.js';

dotenv.config();

const sampleTransactions = [
  { type: 'income', amount: 5200, category: 'Salary', description: 'Monthly salary', date: '2026-01-04' },
  { type: 'expense', amount: 1450, category: 'Rent', description: 'Apartment rent', date: '2026-01-05' },
  { type: 'expense', amount: 320, category: 'Food', description: 'Groceries and meals', date: '2026-01-12' },
  { type: 'income', amount: 850, category: 'Freelance', description: 'Landing page project', date: '2026-02-08' },
  { type: 'expense', amount: 190, category: 'Utilities', description: 'Power and internet', date: '2026-02-11' },
  { type: 'expense', amount: 120, category: 'Transport', description: 'Metro card recharge', date: '2026-03-02' },
  { type: 'income', amount: 5200, category: 'Salary', description: 'Monthly salary', date: '2026-03-04' },
  { type: 'expense', amount: 410, category: 'Health', description: 'Dental appointment', date: '2026-03-17' },
  { type: 'expense', amount: 230, category: 'Entertainment', description: 'Concert tickets', date: '2026-04-09' },
  { type: 'income', amount: 300, category: 'Investments', description: 'Dividend payout', date: '2026-04-16' },
  { type: 'expense', amount: 540, category: 'Shopping', description: 'Work clothes', date: '2026-05-20' },
  { type: 'expense', amount: 285, category: 'Food', description: 'Weekly groceries', date: '2026-06-12' }
];

const seed = async () => {
  await connectDB();

  await Promise.all([
    User.deleteMany({ email: 'demo@fintrack.dev' }),
    Category.deleteMany({ $or: [{ isDefault: true }, { userId: { $exists: true } }] }),
    Transaction.deleteMany({})
  ]);

  await Category.insertMany(defaultCategories.map((category) => ({ ...category, isDefault: true, userId: null })));

  const demoUser = await User.create({
    name: 'Demo User',
    email: 'demo@fintrack.dev',
    password: 'Password123!'
  });

  await Category.create({
    name: 'Education',
    type: 'expense',
    icon: 'book-open',
    color: '#4f46e5',
    userId: demoUser._id,
    isDefault: false
  });

  await Transaction.insertMany(sampleTransactions.map((transaction) => ({ ...transaction, userId: demoUser._id })));

  console.log('FinTrack demo data seeded.');
  await mongoose.connection.close();
};

seed().catch(async (error) => {
  console.error('Seed failed:', error);
  await mongoose.connection.close();
  process.exit(1);
});
