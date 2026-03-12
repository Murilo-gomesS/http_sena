import { Router, Request, Response } from 'express';
import pool from '../db/connection';

const router = Router();

/**
 * GET /
 * Retorna os dados do concurso mais recente.
 */
router.get('/', async (_req: Request, res: Response) => {
  try {
    const result = await pool.query(
      'SELECT * FROM megasena ORDER BY concurso DESC LIMIT 1',
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Nenhum concurso encontrado no banco de dados.' });
    }

    return res.json(result.rows[0]);
  } catch (error) {
    console.error('Erro ao buscar concurso mais recente:', error);
    return res.status(500).json({ message: 'Erro interno do servidor.' });
  }
});

/**
 * GET /:numero
 * Retorna os dados de um concurso específico pelo seu número.
 */
router.get('/:numero', async (req: Request, res: Response) => {
  const { numero } = req.params;

  // Valida se o parâmetro é um número inteiro positivo
  const num = parseInt(numero, 10);
  if (isNaN(num) || num <= 0) {
    return res.status(400).json({ message: 'O número do concurso deve ser um inteiro positivo.' });
  }

  try {
    const result = await pool.query(
      'SELECT * FROM megasena WHERE concurso = $1',
      [num],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: `Não existem dados do concurso ${num}` });
    }

    return res.json(result.rows[0]);
  } catch (error) {
    console.error(`Erro ao buscar concurso ${num}:`, error);
    return res.status(500).json({ message: 'Erro interno do servidor.' });
  }
});

export default router;
