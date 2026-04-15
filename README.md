## CommerceMind

Multi-agent AI platform designed to generate interactive intelligent dashboards and automatic mareketing recommendations for e commerce businesses

## Architecture

- `frontend/`: React (Vite) chat application
- `backend/`: FastAPI HTTP layer and backend-local agent core (`backend/src/`)


## Features

- Multi-agent routing (content, data analysis, customer service, automation)
- React chat UI with agent selection
- REST API endpoint for chat: `POST /api/v1/chat`
- Health endpoint: `GET /health`
- Optional Firestore integration for persistence
- Ecommerce analytics pipeline for CSV and SQLite uploads
- Structured dashboard output with schema, KPIs, insights, strategies, and content

## Ecommerce Pipeline

Uploaded ecommerce files now flow through a dedicated pipeline:

`SchemaAgent` -> `KPIAgent` -> `InsightAgent` -> `MarketingAgent` -> `ContentAgent`




The pipeline is implemented in:
- [backend/src/agents/schema_agent.py](backend/src/agents/schema_agent.py)
- [backend/src/agents/kpi_agent.py](backend/src/agents/kpi_agent.py)
- [backend/src/agents/insight_agent.py](backend/src/agents/insight_agent.py)
- [backend/src/agents/marketing_agent.py](backend/src/agents/marketing_agent.py)
- [backend/src/agents/content_agent.py](backend/src/agents/content_agent.py)
- [backend/src/core/pipeline.py](backend/src/core/pipeline.py)

## Project Layout

```text
multiagentai21/
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── schemas.py
│   │   └── services/
│   │       └── agent_service.py
│   └── requirements.txt
│   └── src/
│       └── ...agent implementation used by API...
└── legacy/
	└── legacy-monolith/
		└── ...archived Streamlit implementation...
```

## Quick Start

## 1. Backend setup

```bash
cd backend
python -m venv .venv

# Windows
.venv\Scripts\activate

# Linux/macOS
# source .venv/bin/activate

pip install -r requirements.txt
```

Copy `backend/.env.example` to `backend/.env` and configure at least:

```env
OPENROUTER_API_KEY=your_openrouter_api_key
FRONTEND_ORIGINS=http://localhost:5173
```

Run API:

```bash
uvicorn app.main:app --reload --port 8000
```

## 2. Frontend setup

```bash
cd frontend
npm install
```

Copy `frontend/.env.example` to `frontend/.env`:

```env
VITE_API_BASE_URL=http://localhost:8000
```

Run frontend:

```bash
npm run dev
```

Open `http://localhost:5173`.