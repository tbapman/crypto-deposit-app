import { NextApiRequest, NextApiResponse } from 'next';
import { connectToDatabase } from '@/lib/mongodb';
import Transaction from '@/models/Transaction';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    await connectToDatabase();

    const { type, data } = req.body;

    if (type === 'TRANSFER_RECEIVED') {
      console.log('Received transfer webhook:', data);

      // 这里可以添加更多处理逻辑，比如发送邮件通知、更新用户余额等

      res.json({ success: true, message: 'Webhook processed successfully' });
    } else {
      res.status(400).json({ error: 'Unknown webhook type' });
    }
  } catch (error) {
    console.error('Webhook processing error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}