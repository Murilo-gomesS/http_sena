import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5432,
  database: process.env.DB_NAME || 'megasena',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
});

/**
 * Tenta conectar ao banco com retentativas, aguardando o PostgreSQL
 * ficar pronto (especialmente relevante no ambiente Docker).
 */
export const connectWithRetry = async (
  maxRetries = 10,
  delayMs = 3000,
): Promise<void> => {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      await pool.query('SELECT 1');
      console.log('✅  Banco de dados conectado com sucesso.');
      return;
    } catch (err) {
      console.log(
        `⏳  Tentativa ${attempt}/${maxRetries} de conexão falhou. Aguardando ${delayMs}ms...`,
      );
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
  throw new Error('Não foi possível conectar ao banco de dados após várias tentativas.');
};

export default pool;
