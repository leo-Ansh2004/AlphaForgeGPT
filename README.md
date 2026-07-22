# AlphaForgeGPT

AlphaForgeGPT is an agentic quantitative research platform that transforms natural-language trading ideas into structured strategies, realistic backtests, risk analysis, and explainable research reports.

> Research. Test. Verify.

## Product workflow

**Trading Idea → Strategy Specification → Signal Construction → Backtest → Risk Verification → Research Report**

The planned platform will clarify ambiguous ideas, construct technical, fundamental, sentiment, and market-regime signals, and evaluate strategies with reproducible experiments and realistic trading assumptions. Research literature may inform internal methodology, but paper ingestion and analysis are not a primary user workflow.

This repository currently contains only the project foundation. Authentication, agents, market-data integration, strategy generation, backtesting, and deployment are intentionally out of scope at this stage.

## Project structure

```text
.
|-- apps/
|   |-- api/                 # FastAPI service and tests
|   `-- web/                 # Next.js App Router frontend
|-- docs/
|   |-- ARCHITECTURE.md
|   |-- PRODUCT_SPEC.md
|   `-- RESEARCH_QUESTIONS.md
|-- .env.example             # Local environment template
|-- AGENTS.md                # Repository engineering instructions
`-- docker-compose.yml       # Local PostgreSQL and Redis
```

## Prerequisites

- Node.js 20.9 or newer and npm
- Python 3.12
- Docker with Docker Compose (optional, for PostgreSQL and Redis)

## Local setup

### Frontend

```bash
cd apps/web
npm install
npm run dev
```

Open <http://localhost:3000>. Run `npm run lint` to lint the frontend.

### Backend

```bash
cd apps/api
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
python -m pip install -e ".[dev]"
uvicorn app.main:app --reload
```

The API is available at <http://localhost:8000>; its health endpoint is `GET /health`. Run `pytest` from `apps/api` to execute backend tests.

### Local services

Copy `.env.example` to `.env`, replace the local-only placeholder credentials, then run:

```bash
docker compose up -d
```

PostgreSQL is exposed on port `5432` and Redis on port `6379`. These services are foundations for future work and are not yet consumed by the applications.

## Status

Initial project foundation only. See [`docs/PRODUCT_SPEC.md`](docs/PRODUCT_SPEC.md) for scope and [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) for the planned system design.
