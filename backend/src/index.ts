import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectWithRetry } from './db/connection';
import megasenaRoutes from './routes/megasena';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// ─── Middlewares ──────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ─── Rotas ────────────────────────────────────────────────────────────────────
app.use('/', megasenaRoutes);

// ─── Inicialização ───────────────────────────────────────────────────────────
const start = async (): Promise<void> => {
  await connectWithRetry();
  app.listen(PORT, () => {
    console.log(`🚀  Servidor rodando na porta ${PORT}`);
  });
};

start().catch((err) => {
  console.error('Falha ao iniciar o servidor:', err);
  process.exit(1);
});
