import { ReactNode } from 'react';

export interface NavItem {
  path: string;
  name: string;
  icon: ReactNode;
}

export enum MessageAuthor {
  USER = 'user',
  AI = 'ai',
}

export interface ChatMessage {
  author: MessageAuthor;
  text: string;
}

export interface PortfolioAsset {
  symbol: string;
  name: string;
  amount: number;
  valueUSD: number;
  change24h: number;
  iconUrl: string;
}

export interface MarketTrend {
  name: string;
  price: number;
  change: number;
}

export interface MarketAsset {
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  iconUrl: string;
}

export interface StakingPool {
  id: string;
  name: "Ethereum" | "Solana" | "Cosmos" | "Polygon";
  asset: string;
  apy: number;
  totalStaked: number;
  logo: string;
}