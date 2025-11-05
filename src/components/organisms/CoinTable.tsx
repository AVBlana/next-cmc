// src/components/organisms/CoinTable.tsx
import styled from "styled-components";
import { useVirtualizer } from "@tanstack/react-virtual";
import { CoinRow } from "../molecules/CoinRow";
import type { Coin } from "../../types/coins";
import { useRef } from "react";

const TableWrapper = styled.div`
  width: 100%;
  max-width: 100%;
  overflow-x: auto;
  background-color: #0b0b0b;
  border: 1px solid #1a1a1a;
  border-radius: 16px;
  font-family: "Orbitron", sans-serif;
  box-shadow: 0 0 25px rgba(0, 255, 200, 0.15);
`;

const HeaderRow = styled.div`
  display: grid;
  grid-template-columns: 40px 60px 1.5fr 1fr 1fr 1fr 1fr 1.5fr 1.5fr 2fr 120px;
  align-items: center;
  font-weight: 700;
  background: linear-gradient(90deg, #0fffc1, #0080ff);
  color: #000;
  position: sticky;
  top: 0;
  z-index: 2;
  height: 60px;
  border-bottom: 2px solid #00ffc1;
  text-transform: uppercase;
  font-size: 0.8rem;
  letter-spacing: 0.5px;
  box-sizing: border-box; /* important for padding alignment */
  padding-left: 1rem;
  padding-right: 1rem;
`;

const ListContainer = styled.div`
  position: relative;
  width: 100%;
`;

interface Props {
  coins: Coin[];
  rowHeight?: number;
}

export function CoinTable({ coins, rowHeight = 60 }: Props) {
  const parentRef = useRef<HTMLDivElement>(null);

  const rowVirtualizer = useVirtualizer({
    count: coins.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => rowHeight,
    overscan: 5,
    getItemKey: (index) => coins[index].id,
  });

  const tableHeight = Math.min(coins.length * rowHeight, 1100);

  return (
    <TableWrapper ref={parentRef} style={{ height: tableHeight }}>
      <HeaderRow>
        <div>#</div>
        <div>Logo</div>
        <div>Name</div>
        <div>Price</div>
        <div>1h %</div>
        <div>24h %</div>
        <div>7d %</div>
        <div>Market Cap</div>
        <div>Volume(24h)</div>
        <div>Circulating Supply</div>
        <div>Last 7d</div>
      </HeaderRow>

      <ListContainer>
        <div
          style={{
            height: `${rowVirtualizer.getTotalSize()}px`,
            width: "100%",
            position: "relative",
          }}
        >
          {rowVirtualizer.getVirtualItems().map((virtualRow) => {
            const coin = coins[virtualRow.index];
            const key = coin?.id || `coin-${virtualRow.index}`;
            return (
              <div
                key={key}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  transform: `translateY(${virtualRow.start}px)`,
                }}
              >
                <CoinRow coin={coin} index={virtualRow.index} />
              </div>
            );
          })}
        </div>
      </ListContainer>
    </TableWrapper>
  );
}
