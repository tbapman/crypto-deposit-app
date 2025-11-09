'use client';

import React, { useState } from 'react';
import { Currency, Network, CURRENCY_CONFIG, getCurrencyNetworks, NETWORK_INFO } from '../types/crypto';

interface CurrencyNetworkSelectorProps {
  onSelectionComplete: (currency: Currency, network: Network) => void;
}

export default function CurrencyNetworkSelector({ onSelectionComplete }: CurrencyNetworkSelectorProps) {
  const [selectedCurrency, setSelectedCurrency] = useState<Currency | null>(null);
  const [selectedNetwork, setSelectedNetwork] = useState<Network | null>(null);

  const availableCurrencies = Object.values(Currency).filter(
    currency => CURRENCY_CONFIG[currency].enabled
  );

  const availableNetworks = selectedCurrency
    ? getCurrencyNetworks(selectedCurrency)
    : [];

  const handleCurrencySelect = (currency: Currency) => {
    setSelectedCurrency(currency);
    setSelectedNetwork(null); // Reset network selection when currency changes
  };

  const handleNetworkSelect = (network: Network) => {
    setSelectedNetwork(network);
  };

  const handleSubmit = () => {
    if (selectedCurrency && selectedNetwork) {
      onSelectionComplete(selectedCurrency, selectedNetwork);
    }
  };

  return (
    <div className="space-y-6">
      {/* Currency Selection */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-gray-800">选择充值币种</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {availableCurrencies.map((currency) => {
            const config = CURRENCY_CONFIG[currency];
            return (
              <button
                key={currency}
                onClick={() => handleCurrencySelect(currency)}
                className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                  selectedCurrency === currency
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {currency.charAt(0)}
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-gray-800">{currency}</p>
                    <p className="text-sm text-gray-500">{config.name}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Network Selection */}
      {selectedCurrency && (
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-800">选择充值网络</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {availableNetworks.map((networkInfo) => (
              <button
                key={networkInfo.network}
                onClick={() => handleNetworkSelect(networkInfo.network)}
                disabled={!networkInfo.enabled}
                className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                  selectedNetwork === networkInfo.network
                    ? 'border-blue-500 bg-blue-50'
                    : networkInfo.enabled
                    ? 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
                    : 'border-gray-100 bg-gray-50 cursor-not-allowed'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs ${
                      networkInfo.network === 'Ethereum'
                        ? 'bg-green-500'
                        : networkInfo.network === 'TRON'
                        ? 'bg-red-500'
                        : 'bg-yellow-500'
                    }`}>
                      {networkInfo.network.charAt(0)}
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-gray-800">{networkInfo.displayName}</p>
                      <p className="text-xs text-gray-500">{networkInfo.protocol}</p>
                    </div>
                  </div>
                  {!networkInfo.enabled && (
                    <span className="text-xs text-orange-500 bg-orange-100 px-2 py-1 rounded-full">
                      待上线
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Submit Button */}
      {selectedCurrency && selectedNetwork && (
        <div className="pt-4">
          <button
            onClick={handleSubmit}
            className="w-full bg-blue-500 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-600 transition-colors duration-200"
          >
            下一步：查看充值地址
          </button>
        </div>
      )}
    </div>
  );
}