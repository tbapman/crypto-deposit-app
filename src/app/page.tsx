'use client';

import { useState } from 'react';
import DepositForm from '@/components/DepositForm';
import TransactionList from '@/components/TransactionList';

export default function Home() {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'deposit' | 'transactions'>('deposit');

  const handleUserRegistered = (user: any) => {
    setCurrentUser(user);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Crypto Deposit System
          </h1>
          <p className="text-xl text-gray-600">
            Secure ERC20 USDT Deposits with Real-time Monitoring
          </p>
        </header>

        <div className="max-w-4xl mx-auto">
          {/* User Registration */}
          {!currentUser && (
            <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6">
                Get Started
              </h2>
              <UserRegistrationForm onUserRegistered={handleUserRegistered} />
            </div>
          )}

          {/* Main Content */}
          {currentUser && (
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              {/* User Info */}
              <div className="bg-indigo-600 text-white p-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-2xl font-semibold">
                      Welcome, {currentUser.email}
                    </h2>
                    <p className="text-indigo-200 mt-1">
                      Wallet: {currentUser.walletAddress}
                    </p>
                  </div>
                  <button
                    onClick={() => setCurrentUser(null)}
                    className="bg-white text-indigo-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                  >
                    Switch User
                  </button>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="border-b border-gray-200">
                <nav className="flex">
                  <button
                    onClick={() => setActiveTab('deposit')}
                    className={`px-6 py-4 font-medium text-sm ${
                      activeTab === 'deposit'
                        ? 'text-indigo-600 border-b-2 border-indigo-600'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    Deposit
                  </button>
                  <button
                    onClick={() => setActiveTab('transactions')}
                    className={`px-6 py-4 font-medium text-sm ${
                      activeTab === 'transactions'
                        ? 'text-indigo-600 border-b-2 border-indigo-600'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    Transactions
                  </button>
                </nav>
              </div>

              {/* Tab Content */}
              <div className="p-6">
                {activeTab === 'deposit' && (
                  <DepositForm userId={currentUser.id} />
                )}
                {activeTab === 'transactions' && (
                  <TransactionList userId={currentUser.id} />
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function UserRegistrationForm({ onUserRegistered }: { onUserRegistered: (user: any) => void }) {
  const [email, setEmail] = useState('');
  const [walletAddress, setWalletAddress] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/users/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          walletAddress,
        }),
      });

      const data = await response.json();

      if (data.success) {
        onUserRegistered(data.user);
      } else {
        alert(data.error || 'Registration failed');
      }
    } catch (error) {
      console.error('Registration error:', error);
      alert('Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
          Email Address
        </label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          placeholder="Enter your email"
        />
      </div>

      <div>
        <label htmlFor="walletAddress" className="block text-sm font-medium text-gray-700 mb-2">
          Your Wallet Address
        </label>
        <input
          type="text"
          id="walletAddress"
          value={walletAddress}
          onChange={(e) => setWalletAddress(e.target.value)}
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 font-mono text-sm"
          placeholder="0x..."
        />
        <p className="mt-1 text-sm text-gray-500">
          This is your main wallet address where funds will be credited
        </p>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-indigo-600 text-white py-3 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {loading ? 'Creating Account...' : 'Create Account & Get Deposit Address'}
      </button>
    </form>
  );
}