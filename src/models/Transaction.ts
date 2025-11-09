import mongoose, { Schema, Document } from 'mongoose';
import { Currency } from '../types/crypto';

export interface ITransaction extends Document {
  userId: mongoose.Types.ObjectId;
  depositAddressId: mongoose.Types.ObjectId;
  txHash: string;
  fromAddress: string;
  toAddress: string;
  amount: string;
  currency: Currency;
  status: 'pending' | 'confirmed' | 'failed';
  blockNumber: number;
  confirmations: number;
  createdAt: Date;
  updatedAt: Date;
}

const TransactionSchema: Schema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    depositAddressId: {
      type: Schema.Types.ObjectId,
      ref: 'DepositAddress',
      required: true,
    },
    txHash: {
      type: String,
      required: true,
      unique: true,
    },
    fromAddress: {
      type: String,
      required: true,
    },
    toAddress: {
      type: String,
      required: true,
    },
    amount: {
      type: String,
      required: true,
    },
    currency: {
      type: String,
      enum: Object.values(Currency),
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'failed'],
      default: 'pending',
    },
    blockNumber: {
      type: Number,
      required: true,
    },
    confirmations: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// 创建索引以提高查询性能
TransactionSchema.index({ userId: 1, createdAt: -1 });
TransactionSchema.index({ txHash: 1 });
TransactionSchema.index({ status: 1 });

export default mongoose.models.Transaction ||
  mongoose.model<ITransaction>('Transaction', TransactionSchema);