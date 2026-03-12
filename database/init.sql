-- ============================================================
--  Inicialização do banco de dados Mega-Sena
-- ============================================================

CREATE TABLE IF NOT EXISTS megasena (
    concurso          INTEGER        PRIMARY KEY,
    data_do_sorteio   DATE           NOT NULL,
    bola1             INTEGER        NOT NULL,
    bola2             INTEGER        NOT NULL,
    bola3             INTEGER        NOT NULL,
    bola4             INTEGER        NOT NULL,
    bola5             INTEGER        NOT NULL,
    bola6             INTEGER        NOT NULL,
    arrecadacao_total NUMERIC(15, 2) DEFAULT 0,
    ganhadores_sena   INTEGER        DEFAULT 0,
    rateio_sena       NUMERIC(15, 2) DEFAULT 0,
    ganhadores_quina  INTEGER        DEFAULT 0,
    rateio_quina      NUMERIC(15, 2) DEFAULT 0,
    ganhadores_quadra INTEGER        DEFAULT 0,
    rateio_quadra     NUMERIC(15, 2) DEFAULT 0,
    acumulado         BOOLEAN        DEFAULT FALSE,
    estimativa_premio NUMERIC(15, 2) DEFAULT 0
);

-- Importa os dados do CSV usando COPY
COPY megasena (
    concurso, data_do_sorteio,
    bola1, bola2, bola3, bola4, bola5, bola6,
    arrecadacao_total,
    ganhadores_sena, rateio_sena,
    ganhadores_quina, rateio_quina,
    ganhadores_quadra, rateio_quadra,
    acumulado, estimativa_premio
)
FROM '/docker-entrypoint-initdb.d/megasena.csv'
WITH (FORMAT CSV, HEADER TRUE, DELIMITER ';');
