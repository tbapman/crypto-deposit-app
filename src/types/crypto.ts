export enum Currency {
  USDT = 'USDT',
  USDC = 'USDC', // Coming soon
}

export enum Network {
  ETHEREUM = 'Ethereum',
  TRON = 'TRON', // Coming soon
  BSC = 'BSC', // Coming soon
}

export enum NetworkProtocol {
  ERC20 = 'ERC20',
  TRC20 = 'TRC20',
  BEP20 = 'BEP20',
}

export interface NetworkConfig {
  name: Network;
  protocol: NetworkProtocol;
  chainId: number;
  rpcUrl: string;
  blockExplorer: string;
  currencyAddress: string; // Contract address for the currency
  nativeSymbol: string; // Native token symbol (ETH, TRX, BNB)
}

export interface CurrencyConfig {
  symbol: Currency;
  name: string;
  decimals: number;
  networks: Network[];
  enabled: boolean;
}

export interface NetworkInfo {
  network: Network;
  protocol: NetworkProtocol;
  displayName: string;
  enabled: boolean;
}

// Configuration for supported currencies
export const CURRENCY_CONFIG: Record<Currency, CurrencyConfig> = {
  [Currency.USDT]: {
    symbol: Currency.USDT,
    name: 'Tether USD',
    decimals: 6,
    networks: [
      Network.ETHEREUM,
      // Network.TRON, // Coming soon
      // Network.BSC, // Coming soon
    ],
    enabled: true,
  },
  [Currency.USDC]: {
    symbol: Currency.USDC,
    name: 'USD Coin',
    decimals: 6,
    networks: [
      Network.ETHEREUM,
      // Network.TRON, // Coming soon
      // Network.BSC, // Coming soon
    ],
    enabled: false, // Coming soon
  },
};

// Configuration for supported networks
export const NETWORK_CONFIG: Record<Network, NetworkConfig> = {
  [Network.ETHEREUM]: {
    name: Network.ETHEREUM,
    protocol: NetworkProtocol.ERC20,
    chainId: 1,
    rpcUrl: process.env.ETHEREUM_RPC_URL || 'https://eth-mainnet.g.alchemy.com/v2/YOUR_API_KEY',
    blockExplorer: 'https://etherscan.io',
    currencyAddress: '0xdAC17F958D2ee523a2206206994597C13D831ec7', // USDT
    nativeSymbol: 'ETH',
  },
  [Network.TRON]: {
    name: Network.TRON,
    protocol: NetworkProtocol.TRC20,
    chainId: 728126428,
    rpcUrl: 'https://api.trongrid.io',
    blockExplorer: 'https://tronscan.org',
    currencyAddress: 'TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t', // USDT TRC20
    nativeSymbol: 'TRX',
  },
  [Network.BSC]: {
    name: Network.BSC,
    protocol: NetworkProtocol.BEP20,
    chainId: 56,
    rpcUrl: 'https://bsc-dataseed.binance.org',
    blockExplorer: 'https://bscscan.com',
    currencyAddress: '0x55d398326f99059fF775485246999027B3197955', // USDT BEP20
    nativeSymbol: 'BNB',
  },
};

// Network info for UI display
export const NETWORK_INFO: Record<Network, NetworkInfo> = {
  [Network.ETHEREUM]: {
    network: Network.ETHEREUM,
    protocol: NetworkProtocol.ERC20,
    displayName: 'Ethereum (ERC20)',
    enabled: true,
  },
  [Network.TRON]: {
    network: Network.TRON,
    protocol: NetworkProtocol.TRC20,
    displayName: 'TRON (TRC20)',
    enabled: false, // Coming soon
  },
  [Network.BSC]: {
    network: Network.BSC,
    protocol: NetworkProtocol.BEP20,
    displayName: 'BSC (BEP20)',
    enabled: false, // Coming soon
  },
};

// Helper functions
export const getCurrencyNetworks = (currency: Currency): NetworkInfo[] => {
  const currencyConfig = CURRENCY_CONFIG[currency];
  if (!currencyConfig.enabled) return [];

  return currencyConfig.networks
    .filter(network => NETWORK_INFO[network].enabled)
    .map(network => NETWORK_INFO[network]);
};

export const getNetworkConfig = (network: Network): NetworkConfig => {
  return NETWORK_CONFIG[network];
};

export const getCurrencyConfig = (currency: Currency): CurrencyConfig => {
  return CURRENCY_CONFIG[currency];
};