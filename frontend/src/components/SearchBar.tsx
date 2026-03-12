import React, { useState } from 'react';
import styled from 'styled-components';
import { useMegaSena } from '../context/MegaSenaContext';

// ─── Styled Components ────────────────────────────────────────────────────────

const Wrapper = styled.div`
  display: flex;
  gap: 12px;
  width: 100%;
  max-width: 520px;
  margin-bottom: 32px;
`;

const Input = styled.input`
  flex: 1;
  padding: 14px 18px;
  border: 2px solid rgba(255, 255, 255, 0.35);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.15);
  color: #ffffff;
  font-size: 1rem;
  outline: none;
  transition: border-color 0.2s, background 0.2s;

  &::placeholder {
    color: rgba(255, 255, 255, 0.55);
  }

  &:focus {
    border-color: #ffd700;
    background: rgba(255, 255, 255, 0.2);
  }
`;

const Button = styled.button`
  padding: 14px 28px;
  background-color: #ffd700;
  color: #064e2e;
  border: none;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  letter-spacing: 0.5px;
  transition: background-color 0.2s, transform 0.1s;

  &:hover {
    background-color: #f0c400;
  }

  &:active {
    transform: scale(0.97);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

// ─── Componente ───────────────────────────────────────────────────────────────

const SearchBar: React.FC = () => {
  const [numero, setNumero] = useState('');
  const { searchConcurso, loading } = useMegaSena();

  const handleSearch = () => {
    const num = parseInt(numero, 10);
    if (!isNaN(num) && num > 0) {
      searchConcurso(num);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSearch();
  };

  return (
    <Wrapper>
      <Input
        type="number"
        placeholder="Número do concurso (ex: 2659)"
        value={numero}
        min="1"
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNumero(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <Button onClick={handleSearch} disabled={loading || numero.trim() === ''}>
        Buscar
      </Button>
    </Wrapper>
  );
};

export default SearchBar;
