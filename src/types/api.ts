// src/types/api.ts
export type CoinAPI = {
  id: number;
  name: string;
  symbol: string;
  cmc_rank?: number;
  circulating_supply?: number;
  quote?: {
    USD: {
      price: number;
      market_cap: number;
      volume_24h: number;
      percent_change_1h: number;
      percent_change_24h: number;
      percent_change_7d: number;
    };
  };
};

export type CoinHistoricalAPI = {
  id: number;
  symbol: string;
  quotes: {
    timestamp: string;
    quote: { USD: { price: number } };
  }[];
};
