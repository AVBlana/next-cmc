// src/hooks/useFetch.tsx
import { useEffect, useState } from "react";
import type { Coin } from "../types/coins";
import type { CoinAPI } from "../types/api";
import { transformCoinData } from "../utils/transformCoinData";

export function useFetch() {
  const [data, setData] = useState<Coin[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController(); // ✅ allows cancellation
    const { signal } = controller;

    async function fetchData() {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch("http://localhost:3000/api/coins", { signal });
        if (!res.ok) throw new Error(`HTTP error ${res.status}`);

        const json = await res.json();
        const formatted = transformCoinData(json.data as CoinAPI[]);
        setData(formatted);
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          // fetch aborted, silently ignore
          return;
        }
        if (err instanceof Error) {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchData();

    // ✅ cleanup: abort previous request on unmount or re-run
    return () => controller.abort();
  }, []);

  return { data, loading, error };
}
