'use client';

import { useState, useEffect } from 'react';
import CurrencyNetworkSelector from './CurrencyNetworkSelector';
import QRCodeComponent from './QRCode';
import { Currency, Network, NETWORK_INFO } from '../types/crypto';

interface DepositAddress {
  address: string;
  currency: string;
  network: string;
  createdAt: string;
}

interface DepositFormProps {
  userId: string;
}

export default function DepositForm({ userId }: DepositFormProps) {
  const [depositAddress, setDepositAddress] = useState<DepositAddress | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState<Currency | null>(null);
  const [selectedNetwork, setSelectedNetwork] = useState<Network | null>(null);
  const [showDepositDetails, setShowDepositDetails] = useState(false);

  const fetchDepositAddress = async (currency: Currency, network: Network) => {
    setLoading(true);
    try {
      const response = await fetch(`/api/deposit/address?userId=${userId}&currency=${currency}&network=${network}`);
      const data = await response.json();

      if (data.success) {
        setDepositAddress(data.depositAddress);
        setShowDepositDetails(true);
      } else {
        console.error('Failed to fetch deposit address:', data.error);
      }
    } catch (error) {
      console.error('Error fetching deposit address:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectionComplete = (currency: Currency, network: Network) => {
    setSelectedCurrency(currency);
    setSelectedNetwork(network);
    fetchDepositAddress(currency, network);
  };

  const copyToClipboard = async () => {
    if (depositAddress) {
      await navigator.clipboard.writeText(depositAddress.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const resetSelection = () => {
    setSelectedCurrency(null);
    setSelectedNetwork(null);
    setShowDepositDetails(false);
    setDepositAddress(null);
  };

  // Show selection interface if no selection made yet
  if (!showDepositDetails) {
    return (
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            充值
          </h3>
          <p className="text-gray-600 mb-6">
            请选择充值币种和网络，系统将为您生成对应的充值地址。
          </p>
        </div>

        <CurrencyNetworkSelector onSelectionComplete={handleSelectionComplete} />

        {loading && (
          <div className="flex justify-center items-center py-4">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500"></div>
            <span className="ml-2 text-gray-600">正在生成充值地址...</span>
          </div>
        )}
      </div>
    );
  }

  // Show deposit details after selection
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          充值 {selectedCurrency}
        </h3>
        <p className="text-gray-600 mb-6">
          请向以下地址发送 {selectedCurrency}。系统将自动检测交易并计入您的账户。
        </p>

        <button
          onClick={resetSelection}
          className="text-sm text-blue-600 hover:text-blue-700 font-medium mb-4"
        >
          ← 重新选择币种和网络
        </button>
      </div>

      {/* QR Code and Address */}
      <div className="bg-gray-50 rounded-lg p-6">
        <div className="flex flex-col md:flex-row gap-6">
          {/* QR Code */}
          <div className="flex flex-col items-center">
            <QRCodeComponent
              text={depositAddress?.address || ''}
              size={200}
              className="mb-4"
            />
            <p className="text-sm text-gray-500 text-center">
              扫描二维码获取充值地址
            </p>
          </div>

          {/* Address Details */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-gray-700">充值地址</span>
              <button
                onClick={copyToClipboard}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                {copied ? '已复制!' : '复制地址'}
              </button>
            </div>

            <div className="bg-white border border-gray-300 rounded-md p-4 mb-4">
              <p className="font-mono text-sm break-all text-gray-800">
                {depositAddress?.address}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-500">币种:</span>
                <span className="ml-2 font-medium text-gray-800">{depositAddress?.currency}</span>
              </div>
              <div>
                <span className="text-gray-500">网络:</span>
                <span className="ml-2 font-medium text-gray-800">{depositAddress?.network}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="font-semibold text-blue-800 mb-2">重要说明</h4>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• 仅向此地址发送 {selectedCurrency} ({NETWORK_INFO[selectedNetwork!]?.protocol})</li>
          <li>• 请勿发送其他加密货币</li>
          <li>• 最低充值金额: 1 {selectedCurrency}</li>
          <li>• 网络: {selectedNetwork} ({NETWORK_INFO[selectedNetwork!]?.protocol})</li>
          <li>• 交易通常需要 2-5 分钟确认</li>
          <li>• 需要 12 个确认才能最终结算</li>
          <li>• 请确保选择正确的网络，否则资产可能丢失</li>
        </ul>
      </div>

      {/* Status Indicator */}
      <div className="flex items-center justify-center p-4 bg-green-50 border border-green-200 rounded-lg">
        <div className="flex items-center">
          <div className="w-3 h-3 bg-green-500 rounded-full mr-3 animate-pulse"></div>
          <span className="text-green-800 font-medium">
            系统正在实时监控充值交易
          </span>
        </div>
      </div>
    </div>
  );
}