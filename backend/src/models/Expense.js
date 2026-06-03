import mongoose from 'mongoose';

const ExpenseSchema = new mongoose.Schema(
  {
    tripId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Trip',
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Expense title is required'],
      trim: true,
    },
    description: String,
    amount: {
      type: Number,
      required: [true, 'Amount is required'],
      min: 0,
    },
    category: {
      type: String,
      enum: ['accommodation', 'food', 'transport', 'activities', 'shopping', 'other'],
      required: true,
    },
    currency: {
      type: String,
      default: 'USD',
    },
    date: {
      type: Date,
      default: Date.now,
    },
    paymentMethod: {
      type: String,
      enum: ['cash', 'credit-card', 'debit-card', 'digital-wallet', 'other'],
      default: 'cash',
    },
    sharedWith: [
      {
        userId: mongoose.Schema.Types.ObjectId,
        amount: Number,
        settled: {
          type: Boolean,
          default: false,
        },
      },
    ],
    receipt: {
      url: String,
      uploadedAt: Date,
    },
    tags: [String],
    notes: String,
  },
  {
    timestamps: true,
  }
);

ExpenseSchema.index({ tripId: 1, date: -1 });
ExpenseSchema.index({ userId: 1 });
ExpenseSchema.index({ category: 1 });

export default mongoose.model('Expense', ExpenseSchema);
