// src/utils/transformCoinData.ts
import type { CoinAPI } from "../types/api";
import type { Coin } from "../types/coins";

export const transformCoinData = (data: CoinAPI[]): Coin[] => {
  return data.map((coin) => {
    // Build base points from available percent changes
    const basePoints = [
      coin.quote?.USD?.percent_change_1h ?? 0,
      coin.quote?.USD?.percent_change_24h ?? 0,
      coin.quote?.USD?.percent_change_7d ?? 0,
    ];

    // Interpolate mid-points for smoother sparkline
    const interpolatedPoints = [
      basePoints[0],
      (basePoints[0] + basePoints[1]) / 2,
      basePoints[1],
      (basePoints[1] + basePoints[2]) / 2,
      basePoints[2],
    ];

    // Apply tiny random variation for "alive" feeling
    const sparkline = interpolatedPoints.map(
      (n) => n + (Math.random() - 0.5) * 0.2
    );

    return {
      id: coin.id,
      name: coin.name,
      symbol: coin.symbol,
      cmc_rank: coin.cmc_rank,
      circulatingSupply: coin.circulating_supply,
      price: coin.quote?.USD?.price ?? 0,
      marketCap: coin.quote?.USD?.market_cap ?? 0,
      volume24h: coin.quote?.USD?.volume_24h ?? 0,
      percent1h: coin.quote?.USD?.percent_change_1h ?? 0,
      percent24h: coin.quote?.USD?.percent_change_24h ?? 0,
      percent7d: coin.quote?.USD?.percent_change_7d ?? 0,
      logoUrl: `https://s2.coinmarketcap.com/static/img/coins/64x64/${coin.id}.png`,
      sparkline_7d: sparkline, // <-- random alive sparkline
    } as Coin;
  });
};
