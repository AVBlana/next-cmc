import styled from "styled-components";

export const CoinCell = styled.td<{ align?: string; color?: string }>`
  text-align: ${({ align }) => align || "left"};
  color: ${({ color }) => color || "inherit"};
  padding: 0.75rem 1rem;
  font-size: 0.9rem;
  border-bottom: 1px solid #eee;
`;
