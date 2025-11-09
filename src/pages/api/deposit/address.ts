import { NextApiRequest, NextApiResponse } from 'next';
import { connectToDatabase } from '@/lib/mongodb';
import DepositAddress from '@/models/DepositAddress';
import User from '@/models/User';
import { Currency, Network } from '@/types/crypto';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'GET' && req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    await connectToDatabase();

    // Support both GET (query params) and POST (body) requests
    let userId, currency, network;

    if (req.method === 'GET') {
      userId = req.query.userId as string;
      currency = req.query.currency as string;
      network = req.query.network as string;
    } else {
      userId = req.body.userId;
      currency = req.body.currency;
      network = req.body.network;
    }

    if (!userId || !currency || !network) {
      return res.status(400).json({ error: 'User ID, currency, and network are required' });
    }

    // 验证用户存在
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // 验证货币和网络的有效性
    if (!Object.values(Currency).includes(currency as Currency)) {
      return res.status(400).json({ error: 'Invalid currency' });
    }

    if (!Object.values(Network).includes(network as Network)) {
      return res.status(400).json({ error: 'Invalid network' });
    }

    // 检查是否已存在该货币和网络的充值地址
    let depositAddress = await DepositAddress.findOne({
      userId,
      currency: currency as Currency,
      network: network as Network,
      isActive: true,
    });

    // 如果没有找到地址，生成新的地址
    if (!depositAddress) {
      // 根据网络生成对应的钱包地址
      let newAddress: string;

      switch (network as Network) {
        case Network.ETHEREUM:
          // 从用户的钱包地址派生或使用相同的地址（简化实现）
          newAddress = user.walletAddress;
          break;
        case Network.TRON:
          // 对于TRON，可以生成TRC20兼容地址或使用转换后的地址
          newAddress = user.walletAddress;
          break;
        case Network.BSC:
          // BSC与Ethereum使用相同的地址格式
          newAddress = user.walletAddress;
          break;
        default:
          return res.status(400).json({ error: 'Unsupported network' });
      }

      // 创建新的充值地址记录
      depositAddress = new DepositAddress({
        userId,
        address: newAddress,
        currency: currency as Currency,
        network: network as Network,
        isActive: true,
      });

      await depositAddress.save();
    }

    res.json({
      success: true,
      depositAddress: {
        address: depositAddress.address,
        currency: depositAddress.currency,
        network: depositAddress.network,
        createdAt: depositAddress.createdAt,
      },
    });
  } catch (error) {
    console.error('Get deposit address error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}