import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';

// ─── Tipos ───────────────────────────────────────────────────────────────────

export interface Concurso {
  concurso: number;
  data_do_sorteio: string;
  bola1: number;
  bola2: number;
  bola3: number;
  bola4: number;
  bola5: number;
  bola6: number;
  arrecadacao_total: string;
  ganhadores_sena: number;
  rateio_sena: string;
  ganhadores_quina: number;
  rateio_quina: string;
  ganhadores_quadra: number;
  rateio_quadra: string;
  acumulado: boolean;
  estimativa_premio: string;
}

interface MegaSenaContextData {
  concurso: Concurso | null;
  loading: boolean;
  error: string | null;
  searchConcurso: (numero: number) => Promise<void>;
}

// ─── Contexto ─────────────────────────────────────────────────────────────────

const MegaSenaContext = createContext<MegaSenaContextData>(
  {} as MegaSenaContextData,
);

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

// ─── Provider ─────────────────────────────────────────────────────────────────

export const MegaSenaProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [concurso, setConcurso] = useState<Concurso | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Carrega o concurso mais recente ao montar a aplicação
  useEffect(() => {
    const fetchLatest = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`${API_URL}/`);
        if (!response.ok) throw new Error('Falha na requisição');
        const data: Concurso = await response.json();
        setConcurso(data);
      } catch {
        setError('Erro ao carregar os dados do concurso mais recente.');
      } finally {
        setLoading(false);
      }
    };

    fetchLatest();
  }, []);

  // Busca um concurso específico pelo número
  const searchConcurso = useCallback(async (numero: number) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_URL}/${numero}`);
      const data = await response.json();

      if (data.message) {
        // API retornou mensagem de erro (ex.: concurso não encontrado)
        setError(data.message);
        setConcurso(null);
      } else {
        setConcurso(data as Concurso);
      }
    } catch {
      setError('Erro ao buscar o concurso. Verifique sua conexão.');
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <MegaSenaContext.Provider value={{ concurso, loading, error, searchConcurso }}>
      {children}
    </MegaSenaContext.Provider>
  );
};

// ─── Hook de acesso ao contexto ───────────────────────────────────────────────

export const useMegaSena = (): MegaSenaContextData => useContext(MegaSenaContext);
