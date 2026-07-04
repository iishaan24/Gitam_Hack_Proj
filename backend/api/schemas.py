from __future__ import annotations

from datetime import datetime
from enum import Enum
from typing import Any, Literal
from uuid import UUID

from pydantic import BaseModel, EmailStr, Field, HttpUrl


class SourceKind(str, Enum):
    article = "article"
    url = "url"
    pdf = "pdf"
    image = "image"


class AnalyzeRequest(BaseModel):
    article_text: str | None = Field(default=None, min_length=1)
    url: HttpUrl | None = None
    source_kind: SourceKind = SourceKind.article
    include_llm_reasoning: bool = True
    include_similar_articles: bool = True
    include_evidence: bool = True


class FactCheckRequest(BaseModel):
    claim: str = Field(min_length=3)
    context_text: str | None = None


class OCRResponse(BaseModel):
    text: str
    pages: int = 0
    confidence: float = 0.0


class ChatRequest(BaseModel):
    message: str = Field(min_length=1)
    context: list[dict[str, Any]] = Field(default_factory=list)


class ChatResponse(BaseModel):
    reply: str
    citations: list[dict[str, Any]] = Field(default_factory=list)


class AuthTokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    expires_in: int


class TokenRefreshRequest(BaseModel):
    refresh_token: str


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class RegisterRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=10)
    full_name: str | None = None


class PasswordResetRequest(BaseModel):
    email: EmailStr


class PasswordResetConfirmRequest(BaseModel):
    token: str
    new_password: str = Field(min_length=10)


class UserOut(BaseModel):
    id: UUID
    email: EmailStr
    full_name: str | None = None
    is_active: bool
    is_admin: bool
    created_at: datetime

    model_config = {"from_attributes": True}


class ClaimOut(BaseModel):
    text: str
    subject: str | None = None
    predicate: str | None = None
    object: str | None = None
    confidence: float = 0.0


class EvidenceOut(BaseModel):
    claim_text: str
    source_title: str
    source_url: HttpUrl
    source_domain: str
    snippet: str
    similarity_score: float
    trust_score: float
    verified: bool


class EntityOut(BaseModel):
    text: str
    label: str
    canonical_name: str | None = None
    canonical_url: str | None = None
    confidence: float = 0.0


class AnalysisResponse(BaseModel):
    id: UUID
    label: Literal["Fake", "Real", "Misleading"]
    credibility_score: float
    confidence_score: float
    clickbait_score: float
    source_reputation_score: float
    evidence_score: float
    similarity_score: float
    sentiment_score: float
    explanation: str
    llm_reasoning: dict[str, Any] | None = None
    claims: list[ClaimOut] = Field(default_factory=list)
    evidence: list[EvidenceOut] = Field(default_factory=list)
    similar_articles: list[dict[str, Any]] = Field(default_factory=list)
    source_reputation: dict[str, Any] = Field(default_factory=dict)
    entities: list[EntityOut] = Field(default_factory=list)
    keywords: list[str] = Field(default_factory=list)
    readability_score: float = 0.0
    language: str = "en"
    created_at: datetime

    model_config = {"from_attributes": True}


class HistoryItem(BaseModel):
    id: UUID
    title: str
    label: str | None = None
    classification: str | None = None
    credibility_score: float | None = None
    confidence_score: float | None = None
    source_type: str
    source_url: str | None = None
    created_at: datetime

    model_config = {"from_attributes": True}


class DashboardMetrics(BaseModel):
    total_analyses: int
    fake_count: int
    real_count: int
    misleading_count: int
    average_credibility_score: float
    average_confidence_score: float
    recent_trends: list[dict[str, Any]] = Field(default_factory=list)


class ReportResponse(AnalysisResponse):
    source_text: str | None = None
    extracted_text: str | None = None
    metadata: dict[str, Any] = Field(default_factory=dict)


class AnalyzeWithFileResponse(AnalysisResponse):
    file_name: str | None = None
    file_type: str | None = None
