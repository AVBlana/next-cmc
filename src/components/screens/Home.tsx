import { useState } from "react";
import { Search } from "../molecules/Search";
import { CoinTable } from "../organisms/CoinTable";
import { useCoinsQuery } from "../../hooks/useCoinQuery";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const { data: coins = [], isLoading, isError, error } = useCoinsQuery();

  const filteredCoins = coins.filter((coin) => {
    const term = searchTerm.toLowerCase();
    return (
      coin.name.toLowerCase().includes(term) ||
      coin.symbol.toLowerCase().includes(term)
    );
  });

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error: {error.message}</p>;

  return (
    <div style={{ width: "100%" }}>
      <Search onSearch={setSearchTerm} />
      {error && <p style={{ color: "red" }}>{error}</p>}
      {!error && <CoinTable coins={filteredCoins} />}
    </div>
  );
}
