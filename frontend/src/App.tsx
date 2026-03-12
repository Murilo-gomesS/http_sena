import React from 'react';
import styled from 'styled-components';
import { MegaSenaProvider } from './context/MegaSenaContext';
import SearchBar from './components/SearchBar';
import ConcursoCard from './components/ConcursoCard';
import GlobalStyle from './styles/GlobalStyle';

// ─── Styled Components ────────────────────────────────────────────────────────

const PageWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 48px 20px 60px;
`;

const Header = styled.header`
  text-align: center;
  margin-bottom: 40px;
`;

const Title = styled.h1`
  font-size: 2.8rem;
  color: #ffd700;
  text-shadow: 2px 3px 8px rgba(0, 0, 0, 0.45);
  margin-bottom: 6px;
`;

const Subtitle = styled.p`
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.75);
  letter-spacing: 0.5px;
`;

// ─── App ─────────────────────────────────────────────────────────────────────

const App: React.FC = () => (
  <MegaSenaProvider>
    <GlobalStyle />
    <PageWrapper>
      <Header>
        <Title>🍀 Mega-Sena</Title>
        <Subtitle>Consulta de Concursos</Subtitle>
      </Header>

      <SearchBar />
      <ConcursoCard />
    </PageWrapper>
  </MegaSenaProvider>
);

export default App;
