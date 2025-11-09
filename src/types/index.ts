export interface User {
  _id: string;
  email: string;
  walletAddress: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface DepositAddress {
  _id: string;
  userId: string;
  address: string;
  currency: 'USDT';
  network: string;
  isActive: boolean;
  createdAt: Date;
}

export interface Transaction {
  _id: string;
  userId: string;
  depositAddressId: string;
  txHash: string;
  fromAddress: string;
  toAddress: string;
  amount: string;
  currency: 'USDT';
  status: 'pending' | 'confirmed' | 'failed';
  blockNumber: number;
  confirmations: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Web3Event {
  transactionHash: string;
  blockNumber: number;
  returnValues: {
    from: string;
    to: string;
    value: string;
  };
}