// src/types/coins.ts
export type Coin = {
  id: number;
  name: string;
  symbol: string;
  cmc_rank?: number;
  circulatingSupply?: number;
  price?: number;
  marketCap?: number;
  volume24h?: number;
  percent1h?: number;
  percent24h?: number;
  percent7d?: number;
  logoUrl?: string;
  sparkline_7d?: number[]; // hourly price array
};
