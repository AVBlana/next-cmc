import type { Coin } from "../../types/coins";
import styled from "styled-components";
import { memo } from "react";
import { Sparklines, SparklinesLine } from "react-sparklines";

const Row = styled.div<{ even?: boolean }>`
  display: grid;
  grid-template-columns: 60px 40px 1.5fr 1fr 1fr 1fr 1fr 1.5fr 1.5fr 2fr 120px;
  align-items: center;
  height: 60px;
  padding: 0 1rem;
  border-bottom: 1px solid #1a1a1a;
  background-color: ${(p) => (p.even ? "#0f0f0f" : "#121212")};
  transition: background 0.2s ease;
  &:hover {
    background-color: #1c1c1c;
  }
`;

const Cell = styled.div<{ color?: string; align?: string }>`
  color: ${(p) => p.color || "#e6e6e6"};
  text-align: ${(p) => p.align || "left"};
  font-size: 0.9rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const Logo = styled.img`
  width: 32px;
  height: 32px;
  border-radius: 50%;
`;

const SparklineWrapper = styled.div`
  width: 100px;
`;

interface Props {
  coin: Coin;
  index: number;
}

function CoinRowBase({ coin, index }: Props) {
  const price = coin.price ? `$${coin.price.toLocaleString()}` : "N/A";
  const marketCap = coin.marketCap
    ? `$${(coin.marketCap / 1e9).toFixed(2)}B`
    : "N/A";
  const volume = coin.volume24h
    ? `$${(coin.volume24h / 1e9).toFixed(2)}B`
    : "N/A";
  const sparklineData = coin.sparkline_7d ?? [];

  const getColor = (n?: number) =>
    n && n > 0 ? "#00ff99" : n && n < 0 ? "#ff4d4d" : "#fff";

  const circulating =
    coin.circulatingSupply !== undefined && coin.circulatingSupply !== null
      ? coin.circulatingSupply.toLocaleString()
      : "N/A";

  const logoUrl = `https://s2.coinmarketcap.com/static/img/coins/64x64/${coin.id}.png`;

  return (
    <Row even={index % 2 === 0}>
      <Cell>{coin.cmc_rank ?? "-"}</Cell>
      <Cell>
        <Logo src={logoUrl} alt={coin.name} />
      </Cell>
      <Cell>{coin.name}</Cell>
      <Cell align="left">{price}</Cell>
      <Cell color={getColor(coin.percent1h)} align="left">
        {coin.percent1h !== undefined ? `${coin.percent1h.toFixed(2)}%` : "N/A"}
      </Cell>
      <Cell color={getColor(coin.percent24h)} align="left">
        {coin.percent24h !== undefined
          ? `${coin.percent24h.toFixed(2)}%`
          : "N/A"}
      </Cell>
      <Cell color={getColor(coin.percent7d)} align="left">
        {coin.percent7d !== undefined ? `${coin.percent7d.toFixed(2)}%` : "N/A"}
      </Cell>
      <Cell align="left">{marketCap}</Cell>
      <Cell align="left">{volume}</Cell>
      <Cell align="left">
        {circulating} {coin.symbol}
      </Cell>
      <Cell>
        {sparklineData.length ? (
          <SparklineWrapper>
            <Sparklines data={sparklineData} width={100} height={20} margin={5}>
              <SparklinesLine
                color={
                  sparklineData[sparklineData.length - 1] >= 0
                    ? "#00ff99"
                    : "#ff4d4d"
                }
                style={{ strokeWidth: 2, fill: "none" }}
              />
            </Sparklines>
          </SparklineWrapper>
        ) : (
          "—"
        )}
      </Cell>
    </Row>
  );
}

// ✅ React.memo for performance
export const CoinRow = memo(CoinRowBase, (prev, next) => {
  // shallow compare main fields to avoid useless re-renders
  return (
    prev.coin.id === next.coin.id &&
    prev.coin.price === next.coin.price &&
    prev.coin.percent1h === next.coin.percent1h &&
    prev.coin.percent24h === next.coin.percent24h &&
    prev.coin.percent7d === next.coin.percent7d
  );
});
