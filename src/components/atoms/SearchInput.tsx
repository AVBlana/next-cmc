// src/components/atoms/SearchInput.tsx
import styled from "styled-components";

interface SearchInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
}

const Input = styled.input`
  width: 100%;
  padding: 0.75rem 1rem;
  font-size: 1rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  margin-bottom: 1rem;
  transition: border-color 0.2s ease;

  &:focus {
    outline: none;
    border-color: #007bff;
  }
`;

export const SearchInput = ({
  value,
  onChange,
  placeholder,
}: SearchInputProps) => (
  <Input value={value} onChange={onChange} placeholder={placeholder} />
);
