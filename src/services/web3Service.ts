import Web3 from 'web3';
import { AbiItem } from 'web3-utils';

const USDT_ABI: AbiItem[] = [
  {
    anonymous: false,
    inputs: [
      { indexed: true, name: 'from', type: 'address' },
      { indexed: true, name: 'to', type: 'address' },
      { indexed: false, name: 'value', type: 'uint256' },
    ],
    name: 'Transfer',
    type: 'event',
  },
  {
    constant: true,
    inputs: [],
    name: 'decimals',
    outputs: [{ name: '', type: 'uint8' }],
    type: 'function',
  },
  {
    constant: true,
    inputs: [{ name: '_owner', type: 'address' }],
    name: 'balanceOf',
    outputs: [{ name: 'balance', type: 'uint256' }],
    type: 'function',
  },
];

export class Web3Service {
  private web3: Web3;
  private usdtContract: any;

  constructor() {
    const providerUrl = process.env.WEB3_PROVIDER_URL;
    if (!providerUrl) {
      throw new Error('WEB3_PROVIDER_URL environment variable is required');
    }

    this.web3 = new Web3(providerUrl);

    const contractAddress = process.env.USDT_CONTRACT_ADDRESS;
    if (!contractAddress) {
      throw new Error('USDT_CONTRACT_ADDRESS environment variable is required');
    }

    this.usdtContract = new this.web3.eth.Contract(USDT_ABI, contractAddress);
  }

  async getCurrentBlock(): Promise<number> {
    const blockNumber = await this.web3.eth.getBlockNumber();
    return Number(blockNumber);
  }

  async getTransactionReceipt(txHash: string) {
    return await this.web3.eth.getTransactionReceipt(txHash);
  }

  async getTransaction(txHash: string) {
    return await this.web3.eth.getTransaction(txHash);
  }

  async getConfirmations(txHash: string): Promise<number> {
    try {
      const receipt = await this.getTransactionReceipt(txHash);
      if (!receipt) return 0;

      const currentBlock = await this.getCurrentBlock();
      return currentBlock - Number(receipt.blockNumber) + 1;
    } catch (error) {
      console.error('Error getting confirmations:', error);
      return 0;
    }
  }

  async getUSDTBalance(address: string): Promise<string> {
    try {
      const balance = await this.usdtContract.methods.balanceOf(address).call();
      const decimals = await this.usdtContract.methods.decimals().call();
      return this.web3.utils.fromWei(balance, 'mwei'); // USDT 使用 6 位小数
    } catch (error) {
      console.error('Error getting USDT balance:', error);
      throw error;
    }
  }

  subscribeToTransfers(
    fromBlock: number | 'latest',
    callback: (error: Error | null, event: any) => void
  ) {
    return this.usdtContract.events.Transfer(
      {
        fromBlock: fromBlock,
      },
      callback
    );
  }

  // 验证地址格式
  isValidAddress(address: string): boolean {
    return this.web3.utils.isAddress(address);
  }

  // 格式化金额（从链上格式转换为可读格式）
  formatAmount(amount: string): string {
    return this.web3.utils.fromWei(amount, 'mwei');
  }

  // 解析金额（从可读格式转换为链上格式）
  parseAmount(amount: string): string {
    return this.web3.utils.toWei(amount, 'mwei');
  }
}

export const web3Service = new Web3Service();