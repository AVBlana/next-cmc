// src/hooks/useCoinsQuery.ts
import { useQuery } from "@tanstack/react-query";
import { transformCoinData } from "../utils/transformCoinData";
import type { CoinAPI } from "../types/api";
import type { Coin } from "../types/coins";

export function useCoinsQuery() {
  return useQuery<Coin[], Error>({
    queryKey: ["coins"],
    queryFn: async () => {
      const coinsRes = await fetch("http://localhost:3000/api/coins");
      if (!coinsRes.ok) throw new Error("Failed to fetch coins");
      const coinsData: { data: CoinAPI[] } = await coinsRes.json();

      // const histRes = await fetch("http://localhost:3000/api/coins/historical");
      // if (!histRes.ok) throw new Error("Failed to fetch historical data");
      // const histData: { data: CoinHistoricalAPI[] } = await histRes.json();

      return transformCoinData(coinsData.data);
    },
    staleTime: 60_000,
    refetchOnWindowFocus: false,
  });
}
