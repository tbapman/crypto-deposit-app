import { NextApiRequest, NextApiResponse } from 'next';
import { connectToDatabase } from '@/lib/mongodb';
import Transaction from '@/models/Transaction';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    await connectToDatabase();

    const { userId, page = '1', limit = '10' } = req.query;

    if (!userId) {
      return res.status(400).json({ error: 'User ID is required' });
    }

    const pageNum = parseInt(page as string);
    const limitNum = parseInt(limit as string);
    const skip = (pageNum - 1) * limitNum;

    // 获取用户的交易记录
    const transactions = await Transaction.find({ userId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum)
      .populate('depositAddressId', 'address currency network');

    // 获取总数用于分页
    const total = await Transaction.countDocuments({ userId });

    res.json({
      success: true,
      transactions: transactions.map(tx => ({
        id: tx._id,
        txHash: tx.txHash,
        fromAddress: tx.fromAddress,
        toAddress: tx.toAddress,
        amount: tx.amount,
        currency: tx.currency,
        status: tx.status,
        blockNumber: tx.blockNumber,
        confirmations: tx.confirmations,
        createdAt: tx.createdAt,
        depositAddress: tx.depositAddressId,
      })),
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        pages: Math.ceil(total / limitNum),
      },
    });
  } catch (error) {
    console.error('Get transactions error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}