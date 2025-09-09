import { PortfolioAsset, StakingPool, MarketAsset } from './types';

export const COLORS = {
  primary: '#0A2E5E', // Deep Blue
  purple: '#6E2BF5', // Cryptographic Purple
  cyan: '#00C1D4', // AI Cyan
  neonBlue: '#007BFF', // Neon Blue
  green: '#28A745',
  red: '#DC3545',
  background: '#0A2E5E',
  cardBackground: '#0F3E7A', // A slightly lighter blue for cards
  textPrimary: '#E0E0E0',
  textSecondary: '#A0A0A0',
};

export const MOCK_PORTFOLIO: PortfolioAsset[] = [
  { symbol: 'ETH', name: 'Ethereum', amount: 2.5, valueUSD: 8750.00, change24h: 2.5, iconUrl: 'https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons@1a63530be6e374711a8554f31b17e4cb92c25669/svg/color/eth.svg' },
  { symbol: 'BTC', name: 'Bitcoin', amount: 0.1, valueUSD: 6800.00, change24h: -1.2, iconUrl: 'https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons@1a63530be6e374711a8554f31b17e4cb92c25669/svg/color/btc.svg' },
  { symbol: 'SOL', name: 'Solana', amount: 50, valueUSD: 7500.00, change24h: 5.8, iconUrl: 'https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons@1a63530be6e374711a8554f31b17e4cb92c25669/svg/color/sol.svg' },
  { symbol: 'ATOM', name: 'Cosmos', amount: 200, valueUSD: 1600.00, change24h: 1.1, iconUrl: 'https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons@1a63530be6e374711a8554f31b17e4cb92c25669/svg/color/atom.svg' },
];

export const MOCK_MARKET_DATA = [
    { name: 'Jan', value: 4000 },
    { name: 'Feb', value: 3000 },
    { name: 'Mar', value: 5000 },
    { name: 'Apr', value: 4500 },
    { name: 'May', value: 6000 },
    { name: 'Jun', value: 5500 },
];

export const MOCK_MARKET_TRENDS: MarketAsset[] = [
  { symbol: 'DOGE', name: 'Dogecoin', price: 0.15, change24h: 12.5, iconUrl: 'https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons@1a63530be6e374711a8554f31b17e4cb92c25669/svg/color/doge.svg' },
  { symbol: 'ADA', name: 'Cardano', price: 0.45, change24h: -3.1, iconUrl: 'https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons@1a63530be6e374711a8554f31b17e4cb92c25669/svg/color/ada.svg' },
  { symbol: 'XRP', name: 'XRP', price: 0.52, change24h: 0.8, iconUrl: 'https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons@1a63530be6e374711a8554f31b17e4cb92c25669/svg/color/xrp.svg' },
  { symbol: 'DOT', name: 'Polkadot', price: 7.20, change24h: 4.2, iconUrl: 'https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons@1a63530be6e374711a8554f31b17e4cb92c25669/svg/color/dot.svg' },
  { symbol: 'LINK', name: 'Chainlink', price: 18.50, change24h: -1.5, iconUrl: 'https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons@1a63530be6e374711a8554f31b17e4cb92c25669/svg/color/link.svg' },
];

export const MOCK_STAKING_POOLS: StakingPool[] = [
  { id: 'eth', name: 'Ethereum', asset: 'ETH', apy: 4.5, totalStaked: 12500000, logo: 'https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons@1a63530be6e374711a8554f31b17e4cb92c25669/svg/color/eth.svg' },
  { id: 'sol', name: 'Solana', asset: 'SOL', apy: 7.2, totalStaked: 380000000, logo: 'https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons@1a63530be6e374711a8554f31b17e4cb92c25669/svg/color/sol.svg' },
  { id: 'atom', name: 'Cosmos', asset: 'ATOM', apy: 14.8, totalStaked: 250000000, logo: 'https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons@1a63530be6e374711a8554f31b17e4cb92c25669/svg/color/atom.svg' },
  { id: 'matic', name: 'Polygon', asset: 'MATIC', apy: 5.5, totalStaked: 4000000000, logo: 'https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons@1a63530be6e374711a8554f31b17e4cb92c25669/svg/color/matic.svg' },
];