'use client';

import { useState, useEffect } from 'react';

interface Transaction {
  id: string;
  txHash: string;
  fromAddress: string;
  toAddress: string;
  amount: string;
  currency: string;
  status: 'pending' | 'confirmed' | 'failed';
  blockNumber: number;
  confirmations: number;
  createdAt: string;
  depositAddress: {
    address: string;
    currency: string;
    network: string;
  };
}

interface TransactionListProps {
  userId: string;
}

export default function TransactionList({ userId }: TransactionListProps) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    fetchTransactions();
  }, [userId, page]);

  // 设置轮询以获取实时更新
  useEffect(() => {
    const interval = setInterval(() => {
      if (transactions.some(tx => tx.status === 'pending')) {
        fetchTransactions();
      }
    }, 5000); // 每5秒检查一次

    return () => clearInterval(interval);
  }, [transactions]);

  const fetchTransactions = async () => {
    try {
      const response = await fetch(
        `/api/transactions?userId=${userId}&page=${page}&limit=10`
      );
      const data = await response.json();

      if (data.success) {
        setTransactions(data.transactions);
        setHasMore(data.pagination.page < data.pagination.pages);
      } else {
        console.error('Failed to fetch transactions:', data.error);
      }
    } catch (error) {
      console.error('Error fetching transactions:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'Confirmed';
      case 'pending':
        return 'Pending';
      case 'failed':
        return 'Failed';
      default:
        return status;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  const shortenAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  if (loading && transactions.length === 0) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          Transaction History
        </h3>
        <p className="text-gray-600">
          Monitor your USDT deposit transactions in real-time
        </p>
      </div>

      {transactions.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-gray-500">No transactions found</p>
          <p className="text-sm text-gray-400 mt-1">
            Your deposit transactions will appear here once detected
          </p>
        </div>
      ) : (
        <>
          <div className="space-y-4">
            {transactions.map((transaction) => (
              <div
                key={transaction.id}
                className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                          transaction.status
                        )}`}
                      >
                        {getStatusText(transaction.status)}
                      </span>
                      <span className="text-sm text-gray-500">
                        Block #{transaction.blockNumber}
                      </span>
                      {transaction.status === 'pending' && (
                        <span className="text-sm text-yellow-600">
                          ({transaction.confirmations}/12 confirmations)
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Amount:</span>
                        <span className="ml-2 font-semibold text-gray-800">
                          {transaction.amount} {transaction.currency}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">From:</span>
                        <span className="ml-2 font-mono text-xs text-gray-600">
                          {shortenAddress(transaction.fromAddress)}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">To:</span>
                        <span className="ml-2 font-mono text-xs text-gray-600">
                          {shortenAddress(transaction.toAddress)}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">Time:</span>
                        <span className="ml-2 text-gray-600">
                          {formatDate(transaction.createdAt)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500 font-mono">
                      {transaction.txHash}
                    </span>
                    <button
                      onClick={() =>
                        window.open(
                          `https://etherscan.io/tx/${transaction.txHash}`,
                          '_blank'
                        )
                      }
                      className="text-xs text-indigo-600 hover:text-indigo-700 font-medium"
                    >
                      View on Explorer
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-between items-center pt-4 border-t border-gray-200">
            <button
              onClick={() => setPage(page - 1)}
              disabled={page === 1}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <span className="text-sm text-gray-700">Page {page}</span>
            <button
              onClick={() => setPage(page + 1)}
              disabled={!hasMore}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}