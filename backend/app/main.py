import os
from typing import List

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from app.schemas import ChatRequest, ChatResponse, EcommerceAnalyzeRequest, EcommerceAnalyzeResponse
from app.services.agent_service import run_chat
from src.core.pipeline import run_pipeline

load_dotenv()

app = FastAPI(
    title="MultiAgentAI21 Backend API",
    version="1.0.0",
    description="Thin API layer over existing MultiAgentAI21 agent system",
)

default_origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]
allowed_origins_env = os.getenv("FRONTEND_ORIGINS", ",".join(default_origins))
allowed_origins: List[str] = [origin.strip() for origin in allowed_origins_env.split(",") if origin.strip()]

for origin in default_origins:
    if origin not in allowed_origins:
        allowed_origins.append(origin)

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health() -> dict:
    return {"status": "ok"}


@app.post("/api/v1/chat", response_model=ChatResponse)
def chat(payload: ChatRequest) -> ChatResponse:
    try:
        result = run_chat(
            message=payload.message,
            agent_type=payload.agent_type,
            session_id=payload.session_id,
            chat_history=[message.model_dump() for message in payload.chat_history or []],
            uploaded_files=[file.model_dump() for file in payload.uploaded_files or []],
        )
        return ChatResponse(**result)
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Chat processing failed: {exc}")


@app.post("/api/v1/ecommerce/analyze", response_model=EcommerceAnalyzeResponse)
def ecommerce_analyze(payload: EcommerceAnalyzeRequest) -> EcommerceAnalyzeResponse:
    if not payload.uploaded_files:
        raise HTTPException(status_code=400, detail="Please upload at least one CSV, Excel, or SQLite file.")

    allowed_extensions = (".csv", ".xlsx", ".db", ".sqlite", ".sqlite3")
    file_item = None
    for candidate in payload.uploaded_files:
        if candidate.name.lower().endswith(allowed_extensions):
            file_item = candidate
            break

    if file_item is None:
        raise HTTPException(status_code=400, detail="Unsupported file type. Please upload CSV, XLSX, or SQLite database files.")

    import base64

    try:
        raw_bytes = base64.b64decode(file_item.content_base64)
        result = run_pipeline(file_item.name, raw_bytes, prompt=payload.prompt or "")
        return EcommerceAnalyzeResponse(**result)
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Ecommerce analysis failed: {exc}")
