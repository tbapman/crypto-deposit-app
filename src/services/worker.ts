import { web3Service } from './web3Service';
import { connectToDatabase } from '@/lib/mongodb';
import DepositAddress from '@/models/DepositAddress';
import Transaction from '@/models/Transaction';
import axios from 'axios';

class EventListenerWorker {
  private isRunning = false;
  private subscription: any = null;

  async start() {
    if (this.isRunning) {
      console.log('Worker is already running');
      return;
    }

    console.log('Starting event listener worker...');
    this.isRunning = true;

    try {
      // 连接到数据库
      await connectToDatabase();
      console.log('Connected to database');

      // 获取当前区块
      const currentBlock = await web3Service.getCurrentBlock();
      console.log(`Current block: ${currentBlock}`);

      // 开始监听 Transfer 事件
      this.subscription = web3Service.subscribeToTransfers(
        currentBlock - 100, // 监听最近 100 个区块
        this.handleTransferEvent.bind(this)
      );

      console.log('Event listener started successfully');
    } catch (error) {
      console.error('Failed to start worker:', error);
      this.isRunning = false;
    }
  }

  async stop() {
    if (this.subscription) {
      this.subscription.unsubscribe();
      this.subscription = null;
    }
    this.isRunning = false;
    console.log('Event listener stopped');
  }

  private async handleTransferEvent(error: Error | null, event: any) {
    if (error) {
      console.error('Error in transfer event:', error);
      return;
    }

    try {
      const { transactionHash, blockNumber, returnValues } = event;
      const { from, to, value } = returnValues;

      console.log(`New transfer detected: ${transactionHash}`);
      console.log(`From: ${from}, To: ${to}, Amount: ${value}`);

      // 检查是否是我们的充值地址
      const depositAddress = await DepositAddress.findOne({
        address: to.toLowerCase(),
        isActive: true,
      });

      if (!depositAddress) {
        console.log(`Address ${to} is not a monitored deposit address`);
        return;
      }

      console.log(`Found matching deposit address for user: ${depositAddress.userId}`);

      // 检查是否已存在该交易
      const existingTx = await Transaction.findOne({ txHash: transactionHash });
      if (existingTx) {
        console.log(`Transaction ${transactionHash} already processed`);
        return;
      }

      // 创建新交易记录
      const transaction = new Transaction({
        userId: depositAddress.userId,
        depositAddressId: depositAddress._id,
        txHash: transactionHash,
        fromAddress: from.toLowerCase(),
        toAddress: to.toLowerCase(),
        amount: web3Service.formatAmount(value),
        currency: 'USDT',
        status: 'pending',
        blockNumber,
        confirmations: 1,
      });

      await transaction.save();
      console.log(`Transaction saved: ${transactionHash}`);

      // 回调 Next.js API 通知前端
      await this.notifyFrontend(transaction);

    } catch (error) {
      console.error('Error processing transfer event:', error);
    }
  }

  private async notifyFrontend(transaction: any) {
    try {
      const callbackUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';

      await axios.post(`${callbackUrl}/api/transactions/webhook`, {
        type: 'TRANSFER_RECEIVED',
        data: {
          transactionId: transaction._id,
          txHash: transaction.txHash,
          userId: transaction.userId,
          amount: transaction.amount,
          status: transaction.status,
        },
      });

      console.log('Frontend notified successfully');
    } catch (error) {
      console.error('Failed to notify frontend:', error);
    }
  }

  // 定期更新交易确认数
  async updateConfirmations() {
    try {
      const pendingTransactions = await Transaction.find({ status: 'pending' });

      for (const tx of pendingTransactions) {
        const confirmations = await web3Service.getConfirmations(tx.txHash);

        if (confirmations >= 12) { // 12个确认后标记为确认
          tx.status = 'confirmed';
          tx.confirmations = confirmations;
          await tx.save();

          console.log(`Transaction ${tx.txHash} confirmed with ${confirmations} confirmations`);

          // 通知前端交易已确认
          await this.notifyFrontend(tx);
        } else {
          tx.confirmations = confirmations;
          await tx.save();
        }
      }
    } catch (error) {
      console.error('Error updating confirmations:', error);
    }
  }
}

// 启动 worker
const worker = new EventListenerWorker();

// 处理进程退出
process.on('SIGINT', async () => {
  console.log('Received SIGINT, shutting down...');
  await worker.stop();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('Received SIGTERM, shutting down...');
  await worker.stop();
  process.exit(0);
});

// 启动 worker
worker.start();

// 每30秒更新一次确认数
setInterval(() => {
  worker.updateConfirmations();
}, 30000);