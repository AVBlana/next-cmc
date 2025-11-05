import styled from "styled-components";
import { useState, useEffect } from "react";
import { useDebounce } from "../../hooks/useDebounce";

interface SearchProps {
  onSearch: (term: string) => void;
}

export const Search = ({ onSearch }: SearchProps) => {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 400);

  useEffect(() => {
    onSearch(debouncedQuery.trim());
  }, [debouncedQuery, onSearch]);

  const handleClear = () => setQuery("");

  return (
    <Container>
      <InputWrapper>
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a coin..."
        />
        {query && <ClearButton onClick={handleClear}>×</ClearButton>}
      </InputWrapper>
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  margin-bottom: 20px;
`;

const InputWrapper = styled.div`
  position: relative;
  width: 200px;
  align-items: center;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.75rem 2.5rem 0.75rem 1rem; /* add right padding for the button */
  border-radius: 8px;
  border: 1px solid #222;
  background-color: #121212;
  color: #fff;
  font-size: 1rem;
  outline: none;
  transition: all 0.2s;

  &::placeholder {
    color: #888;
  }

  &:focus {
    border-color: #00ff99;
    box-shadow: 0 0 8px #00ff99;
  }
`;

const ClearButton = styled.button`
  position: absolute;
  right: -60px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: #888;
  font-size: 1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    color: #fff;
  }
`;
