# 🍀 Mega-Sena — Consulta de Concursos

Aplicação full-stack para consulta de concursos da Mega-Sena, composta por três containers Docker:

| Container | Tecnologia | Porta |
|---|---|---|
| `postgres` | PostgreSQL 15 | 5432 |
| `server` | Node.js + Express + TypeScript | 3001 |
| `front` | React + TypeScript + Styled Components | 3000 |

---

## Pré-requisitos

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) instalado e em execução
- [Docker Compose](https://docs.docker.com/compose/) (já incluído no Docker Desktop)

---

## Configuração

As credenciais e portas da aplicação são controladas pelo arquivo `.env` na raiz do projeto.  
O arquivo já vem preenchido com valores padrão:

```env
# Banco de Dados
DB_NAME=megasena
DB_USER=postgres
DB_PASSWORD=postgres123
DB_PORT=5432

# Backend
SERVER_PORT=3001

# Frontend
FRONTEND_PORT=3000
```

Altere os valores conforme necessário antes de subir os containers.

---

## Como executar

### 1. Clone ou acesse a pasta do projeto

```bash
cd "Ativ.3"
```

### 2. Suba todos os containers

```bash
docker compose up --build
```

> Na primeira execução o Docker irá baixar as imagens e instalar as dependências — isso pode levar alguns minutos.

### 3. Acesse a aplicação

| Serviço | URL |
|---|---|
| **Frontend** | http://localhost:3000 |
| **API — último concurso** | http://localhost:3001/ |
| **API — concurso específico** | http://localhost:3001/2657 |

---

## Concursos cadastrados no banco

| # | Concurso | Data | Dezenas | Acumulado |
|---|---|---|---|---|
| 1 | 2638 | 25/11/2023 | 13 – 24 – 32 – 44 – 53 – 59 | Sim |
| 2 | 2639 | 28/11/2023 | 05 – 11 – 22 – 38 – 46 – 57 | Sim |
| 3 | 2640 | 02/12/2023 | 04 – 18 – 26 – 37 – 49 – 58 | Sim |
| 4 | 2641 | 05/12/2023 | 11 – 21 – 30 – 40 – 52 – 59 | Sim |
| 5 | 2642 | 09/12/2023 | 07 – 16 – 24 – 38 – 47 – 60 | Sim |
| 6 | 2643 | 12/12/2023 | 03 – 14 – 28 – 41 – 51 – 57 | Sim |
| 7 | 2644 | 16/12/2023 | 09 – 20 – 33 – 44 – 54 – 61 | Não |
| 8 | 2645 | 19/12/2023 | 02 – 15 – 27 – 36 – 48 – 55 | Sim |
| 9 | 2646 | 23/12/2023 | 06 – 19 – 31 – 43 – 50 – 56 | Sim |
| 10 | 2647 | 26/12/2023 | 01 – 13 – 22 – 35 – 46 – 60 | Sim |
| 11 | 2648 | 30/12/2023 | 08 – 17 – 25 – 39 – 53 – 62 | Não |
| 12 | 2649 | 03/01/2024 | 05 – 12 – 29 – 42 – 49 – 58 | Sim |
| 13 | 2650 | 06/01/2024 | 11 – 23 – 36 – 42 – 51 – 59 | Não |
| 14 | 2651 | 09/01/2024 | 04 – 17 – 28 – 35 – 47 – 58 | Sim |
| 15 | 2652 | 13/01/2024 | 07 – 14 – 23 – 31 – 48 – 55 | Sim |
| 16 | 2653 | 16/01/2024 | 02 – 19 – 27 – 40 – 52 – 60 | Sim |
| 17 | 2654 | 20/01/2024 | 08 – 16 – 34 – 43 – 53 – 57 | Sim |
| 18 | 2655 | 23/01/2024 | 01 – 13 – 22 – 38 – 49 – 56 | Sim |
| 19 | 2656 | 27/01/2024 | 05 – 20 – 29 – 37 – 44 – 61 | Sim |
| 20 | 2657 | 30/01/2024 | 10 – 18 – 33 – 41 – 50 – 63 | Não |
| 21 | 2658 | 03/02/2024 | 03 – 15 – 26 – 39 – 46 – 54 | Sim |
| 22 | 2659 | 06/02/2024 | 09 – 21 – 30 – 45 – 55 – 62 | Não |

> O concurso mais recente é o **2659**. Ao acessar `http://localhost:3001/` ou carregar o frontend, seus dados são exibidos automaticamente.

---

## Endpoints da API

### `GET /`
Retorna os dados do concurso **mais recente** cadastrado no banco.

**Resposta de sucesso (`200`):**
```json
{
  "concurso": 2659,
  "data_do_sorteio": "2024-02-06",
  "bola1": 9,
  "bola2": 21,
  "bola3": 30,
  "bola4": 45,
  "bola5": 55,
  "bola6": 62,
  "arrecadacao_total": "35000000.00",
  "ganhadores_sena": 1,
  "rateio_sena": "35000000.00",
  "ganhadores_quina": 48,
  "rateio_quina": "36700.00",
  "ganhadores_quadra": 2620,
  "rateio_quadra": "1050.00",
  "acumulado": false,
  "estimativa_premio": "3000000.00"
}
```

---

### `GET /:numero`
Retorna os dados do concurso informado pelo número.

**Exemplo:** `GET /2659`

**Resposta — concurso encontrado (`200`):** mesmo formato acima.

**Resposta — concurso não encontrado (`404`):**
```json
{
  "message": "Não existem dados do concurso 9999"
}
```

---

## Funcionalidades do Frontend

- Ao carregar a página, exibe automaticamente os dados do **concurso mais recente**.
- Campo de busca numérico para pesquisar qualquer concurso pelo número.
- Exibe as **6 dezenas sorteadas** em bolas estilizadas.
- Mostra arrecadação total, ganhadores e rateios de sena, quina e quadra.
- Badge indicando se o concurso foi **acumulado** ou teve ganhador.
- Mensagem de erro clara quando o concurso pesquisado não existe.

---

## Estrutura do Projeto

```
Ativ.3/
├── .env
├── docker-compose.yml
├── README.md
│
├── database/
│   ├── init.sql          ← cria a tabela e importa o CSV
│   └── megasena.csv      ← dados dos concursos
│
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   ├── tsconfig.json
│   └── src/
│       ├── index.ts
│       ├── db/connection.ts
│       └── routes/megasena.ts
│
└── frontend/
    ├── Dockerfile
    ├── package.json
    ├── tsconfig.json
    ├── public/index.html
    └── src/
        ├── index.tsx
        ├── App.tsx
        ├── context/MegaSenaContext.tsx
        ├── styles/GlobalStyle.ts
        └── components/
            ├── SearchBar.tsx
            └── ConcursoCard.tsx
```

---

## Comandos úteis

```bash
# Subir em background (sem travar o terminal)
docker compose up --build -d

# Ver logs de um container específico
docker compose logs server
docker compose logs front
docker compose logs postgres

# Parar todos os containers
docker compose down

# Parar e remover volumes (apaga os dados do banco)
docker compose down -v
```

---

## Adicionando dados reais

Substitua o arquivo [database/megasena.csv](database/megasena.csv) pelos dados oficiais disponíveis no site da Caixa Econômica Federal, mantendo o mesmo formato de cabeçalho com separador `;`.

Após substituir o arquivo, recrie o container do banco para reimportar:

```bash
docker compose down -v
docker compose up --build
```
