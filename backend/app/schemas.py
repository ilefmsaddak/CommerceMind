from typing import Any, Dict, List, Optional

from pydantic import BaseModel, Field


class ChatMessage(BaseModel):
    role: str = Field(..., description="Message role (user or assistant)")
    content: str = Field(..., description="Message content")


class UploadedFile(BaseModel):
    name: str = Field(..., description="Original file name")
    content_base64: str = Field(..., description="Base64-encoded file content")
    mime_type: Optional[str] = Field(default=None, description="Browser-provided MIME type")


class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1, description="User prompt")
    agent_type: Optional[str] = Field(
        default=None,
        description="Optional agent type override"
    )
    session_id: Optional[str] = Field(default=None)
    chat_history: Optional[List[ChatMessage]] = Field(default_factory=list)
    uploaded_files: Optional[List[UploadedFile]] = Field(default_factory=list)


class ChatResponse(BaseModel):
    content: str
    success: bool
    agent_type: Optional[str] = None
    execution_time: float = 0.0
    metadata: Optional[Dict[str, Any]] = None
    error: Optional[str] = None


class EcommerceAnalyzeRequest(BaseModel):
    prompt: Optional[str] = Field(default="", description="Optional analysis prompt")
    uploaded_files: List[UploadedFile] = Field(default_factory=list)


class EcommerceAnalyzeResponse(BaseModel):
    file_name: str
    schema: Dict[str, Any]
    kpis: Dict[str, Any]
    insights: Dict[str, Any]
    strategies: Dict[str, Any]
    content: Dict[str, Any]
    explainability: Dict[str, Any]
    dashboard: Dict[str, Any]
    note: str
