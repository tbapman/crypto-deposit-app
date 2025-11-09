import { NextApiRequest, NextApiResponse } from 'next';
import { connectToDatabase } from '@/lib/mongodb';
import User from '@/models/User';
import DepositAddress from '@/models/DepositAddress';

// 生成随机以太坊地址（简化版，实际项目中应该使用安全的密钥管理）
function generateDepositAddress(): string {
  const chars = '0123456789abcdef';
  let address = '0x';
  for (let i = 0; i < 40; i++) {
    address += chars[Math.floor(Math.random() * chars.length)];
  }
  return address;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    await connectToDatabase();

    const { email, walletAddress } = req.body;

    if (!email || !walletAddress) {
      return res.status(400).json({ error: 'Email and wallet address are required' });
    }

    // 检查用户是否已存在
    const existingUser = await User.findOne({
      $or: [{ email }, { walletAddress }],
    });

    if (existingUser) {
      return res.status(409).json({ error: 'User already exists' });
    }

    // 创建新用户
    const user = new User({
      email,
      walletAddress: walletAddress.toLowerCase(),
    });

    await user.save();

    // 为用户生成充值地址
    const depositAddress = new DepositAddress({
      userId: user._id,
      address: generateDepositAddress(),
      currency: 'USDT',
      network: 'Ethereum',
    });

    await depositAddress.save();

    res.status(201).json({
      success: true,
      user: {
        id: user._id,
        email: user.email,
        walletAddress: user.walletAddress,
      },
      depositAddress: {
        address: depositAddress.address,
        currency: depositAddress.currency,
        network: depositAddress.network,
      },
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}