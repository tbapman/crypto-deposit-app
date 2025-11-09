import mongoose, { Schema, Document } from 'mongoose';
import { Currency, Network } from '../types/crypto';

export interface IDepositAddress extends Document {
  userId: mongoose.Types.ObjectId;
  address: string;
  currency: Currency;
  network: Network;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const DepositAddressSchema: Schema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    address: {
      type: String,
      required: true,
      unique: true,
    },
    currency: {
      type: String,
      enum: Object.values(Currency),
      required: true,
    },
    network: {
      type: String,
      enum: Object.values(Network),
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: true },
  }
);

export default mongoose.models.DepositAddress ||
  mongoose.model<IDepositAddress>('DepositAddress', DepositAddressSchema);