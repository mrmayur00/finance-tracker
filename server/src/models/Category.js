import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Category name is required'],
      trim: true,
      maxlength: 60
    },
    type: {
      type: String,
      enum: ['income', 'expense'],
      required: [true, 'Category type is required']
    },
    icon: {
      type: String,
      default: 'circle'
    },
    color: {
      type: String,
      default: '#2563eb'
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null
    },
    isDefault: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

categorySchema.index({ name: 1, type: 1, userId: 1 }, { unique: true });

export const Category = mongoose.model('Category', categorySchema);
