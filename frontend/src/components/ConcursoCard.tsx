import React from 'react';
import styled, { keyframes } from 'styled-components';
import { useMegaSena } from '../context/MegaSenaContext';

// ─── Animações ────────────────────────────────────────────────────────────────

const spin = keyframes`
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
`;

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
`;

// ─── Styled Components ────────────────────────────────────────────────────────

const Card = styled.div`
  background: #ffffff;
  border-radius: 18px;
  padding: 32px;
  width: 100%;
  max-width: 620px;
  box-shadow: 0 12px 48px rgba(0, 0, 0, 0.3);
  animation: ${fadeIn} 0.4s ease;
`;

const CardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 6px;
  padding-bottom: 14px;
  border-bottom: 2px solid #e8f5e9;
`;

const ConcursoTitle = styled.h2`
  color: #064e2e;
  font-size: 1.5rem;
`;

const Badge = styled.span<{ $acumulado: boolean }>`
  padding: 5px 14px;
  border-radius: 20px;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  background-color: ${({ $acumulado }: { $acumulado: boolean }) =>
    $acumulado ? '#e53935' : '#2e7d32'};
  color: #ffffff;
`;

const DateText = styled.p`
  text-align: center;
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 20px;

  strong {
    color: #333;
  }
`;

const BallsRow = styled.div`
  display: flex;
  gap: 10px;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 28px;
`;

const Ball = styled.span`
  width: 54px;
  height: 54px;
  border-radius: 50%;
  background: linear-gradient(145deg, #0d9657, #064e2e);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.15rem;
  font-weight: 700;
  box-shadow: 0 4px 10px rgba(6, 78, 46, 0.4);
  user-select: none;
`;

const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const InfoItem = styled.div`
  background: #f1f8f4;
  border-radius: 10px;
  padding: 14px 16px;
`;

const InfoLabel = styled.p`
  font-size: 0.72rem;
  color: #777;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  margin-bottom: 5px;
`;

const InfoValue = styled.p`
  font-size: 1rem;
  font-weight: 700;
  color: #064e2e;
`;

const Spinner = styled.div`
  width: 52px;
  height: 52px;
  border: 5px solid rgba(255, 255, 255, 0.3);
  border-top-color: #ffd700;
  border-radius: 50%;
  animation: ${spin} 0.7s linear infinite;
  margin: 48px auto;
`;

const ErrorBox = styled.div`
  background: #fff8e1;
  border: 2px solid #ffca28;
  border-radius: 14px;
  padding: 24px 28px;
  text-align: center;
  color: #7b5800;
  font-size: 1rem;
  font-weight: 500;
  width: 100%;
  max-width: 620px;
  animation: ${fadeIn} 0.3s ease;
`;

// ─── Helpers ─────────────────────────────────────────────────────────────────

const formatBRL = (value: string | number): string =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(
    typeof value === 'string' ? parseFloat(value) : value,
  );

const formatDate = (dateStr: string): string =>
  new Date(dateStr).toLocaleDateString('pt-BR', { timeZone: 'UTC' });

// ─── Componente ───────────────────────────────────────────────────────────────

const ConcursoCard: React.FC = () => {
  const { concurso, loading, error } = useMegaSena();

  if (loading) return <Spinner />;

  if (error) return <ErrorBox>⚠️ {error}</ErrorBox>;

  if (!concurso) return null;

  const bolas = [
    concurso.bola1,
    concurso.bola2,
    concurso.bola3,
    concurso.bola4,
    concurso.bola5,
    concurso.bola6,
  ];

  return (
    <Card>
      <CardHeader>
        <ConcursoTitle>Concurso #{concurso.concurso}</ConcursoTitle>
        <Badge $acumulado={concurso.acumulado}>
          {concurso.acumulado ? 'Acumulado' : 'Com Ganhador'}
        </Badge>
      </CardHeader>

      <DateText>
        Data do sorteio: <strong>{formatDate(concurso.data_do_sorteio)}</strong>
      </DateText>

      <BallsRow>
        {bolas.map((bola, index) => (
          <Ball key={index}>{String(bola).padStart(2, '0')}</Ball>
        ))}
      </BallsRow>

      <InfoGrid>
        <InfoItem>
          <InfoLabel>Arrecadação Total</InfoLabel>
          <InfoValue>{formatBRL(concurso.arrecadacao_total)}</InfoValue>
        </InfoItem>

        <InfoItem>
          <InfoLabel>Estimativa Próximo Prêmio</InfoLabel>
          <InfoValue>{formatBRL(concurso.estimativa_premio)}</InfoValue>
        </InfoItem>

        <InfoItem>
          <InfoLabel>Ganhadores — Sena</InfoLabel>
          <InfoValue>{concurso.ganhadores_sena}</InfoValue>
        </InfoItem>

        <InfoItem>
          <InfoLabel>Rateio — Sena</InfoLabel>
          <InfoValue>{formatBRL(concurso.rateio_sena)}</InfoValue>
        </InfoItem>

        <InfoItem>
          <InfoLabel>Ganhadores — Quina</InfoLabel>
          <InfoValue>{concurso.ganhadores_quina}</InfoValue>
        </InfoItem>

        <InfoItem>
          <InfoLabel>Rateio — Quina</InfoLabel>
          <InfoValue>{formatBRL(concurso.rateio_quina)}</InfoValue>
        </InfoItem>

        <InfoItem>
          <InfoLabel>Ganhadores — Quadra</InfoLabel>
          <InfoValue>{concurso.ganhadores_quadra}</InfoValue>
        </InfoItem>

        <InfoItem>
          <InfoLabel>Rateio — Quadra</InfoLabel>
          <InfoValue>{formatBRL(concurso.rateio_quadra)}</InfoValue>
        </InfoItem>
      </InfoGrid>
    </Card>
  );
};

export default ConcursoCard;
