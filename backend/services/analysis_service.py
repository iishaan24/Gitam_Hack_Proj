from __future__ import annotations

import io
import json
from dataclasses import dataclass
from typing import Any
from urllib.parse import urljoin, urlparse

import requests
from bs4 import BeautifulSoup
from sqlalchemy.orm import Session

from backend.api.schemas import AnalysisResponse, ChatResponse, DashboardMetrics, FactCheckRequest, OCRResponse, ReportResponse
from backend.config import get_settings
from backend.database.init_db import initialize_database
from backend.fact_checker.claims import Claim, ClaimExtractor
from backend.fact_checker.evidence import EvidenceMatch, EvidenceRetriever
from backend.fact_checker.verification import VerificationEngine
from backend.llm.client import OpenAICompatibleClient
from backend.models.analysis import AnalysisRecord, AnalysisStatus
from backend.nlp.clickbait import ClickbaitDetector
from backend.nlp.engine import NlpEngine
from backend.ocr.engine import OCRService
from backend.repositories.analysis_repository import AnalysisRepository
from backend.repositories.audit_repository import AuditRepository
from backend.repositories.evidence_repository import EvidenceRepository
from backend.repositories.trusted_article_repository import TrustedArticleRepository
from backend.repositories.user_repository import UserRepository
from backend.services.credibility import CredibilityScorer
from backend.services.source_reputation import SourceReputationService
from backend.utils.text import clean_text, split_sentences

settings = get_settings()


@dataclass(slots=True)
class IngestedContent:
    text: str
    file_name: str | None = None
    file_type: str | None = None
    pages: int | None = None
    ocr_confidence: float | None = None


class AnalysisService:
    def __init__(self) -> None:
        self.nlp = NlpEngine(settings.spacy_model)
        self.clickbait = ClickbaitDetector()
        self.claim_extractor = ClaimExtractor(settings.spacy_model)
        self.evidence_retriever = EvidenceRetriever()
        self.verifier = VerificationEngine()
        self.llm = OpenAICompatibleClient()
        self.scorer = CredibilityScorer()
        self.ocr = OCRService()
        self.source_reputation = SourceReputationService()
        self.analysis_repository = AnalysisRepository()
        self.evidence_repository = EvidenceRepository()
        self.trusted_article_repository = TrustedArticleRepository()
        self.audit_repository = AuditRepository()
        self.user_repository = UserRepository()
        initialize_database()

    def analyze_payload(self, payload: dict[str, Any], db: Session | None = None) -> dict[str, Any]:
        article_text = payload.get("article_text") or ""
        url = payload.get("url")
        source_kind = payload.get("source_kind", "article")
        include_llm_reasoning = bool(payload.get("include_llm_reasoning", True))
        include_similar_articles = bool(payload.get("include_similar_articles", True))
        include_evidence = bool(payload.get("include_evidence", True))
        return self.analyze_text(
            article_text=article_text,
            source_url=str(url) if url else None,
            source_kind=source_kind,
            include_llm_reasoning=include_llm_reasoning,
            include_similar_articles=include_similar_articles,
            include_evidence=include_evidence,
            metadata={"request": payload},
            db=db,
        )

    def analyze_text(
        self,
        *,
        article_text: str,
        source_url: str | None = None,
        source_kind: str = "article",
        include_llm_reasoning: bool = True,
        include_similar_articles: bool = True,
        include_evidence: bool = True,
        metadata: dict[str, Any] | None = None,
        db: Session | None = None,
    ) -> dict[str, Any]:
        extracted_text = clean_text(article_text)
        fetch_details: dict[str, Any] = {}
        if source_kind == "url" and source_url:
            fetched = self._fetch_url_content(source_url)
            if fetched:
                extracted_text = fetched.text
                fetch_details = {"fetched_title": fetched.file_name, "fetched_type": fetched.file_type}
        if not extracted_text:
            raise ValueError("No analyzable text was provided")

        nlp_result = self.nlp.analyze(extracted_text)
        lead_sentence = split_sentences(extracted_text)[:1]
        headline = lead_sentence[0] if lead_sentence else extracted_text[:160]
        clickbait_result = self.clickbait.analyze(headline)
        source_reputation = self.source_reputation.analyze(source_url)
        claims = self.claim_extractor.extract(extracted_text)
        evidence = self.evidence_retriever.search_many(claims, top_k=5) if include_evidence else []
        similar_articles = self.evidence_retriever.similar_articles(extracted_text, top_k=5) if include_similar_articles else []
        verification_outcomes, support_score, contradiction_score = self.verifier.verify(claims, evidence)
        verified_claims = sum(1 for outcome in verification_outcomes if outcome.status == "verified")

        llm_reasoning = self.llm.analyze(
            {
                "claims": [claim.to_dict() for claim in claims],
                "evidence": [match.to_dict() for match in evidence],
                "source_reputation": source_reputation.to_dict(),
                "clickbait_score": clickbait_result.score,
                "support_score": support_score,
                "contradiction_score": contradiction_score,
                "language": nlp_result.get("language"),
                "summary": nlp_result.get("summary"),
                "keywords": nlp_result.get("keywords"),
                "entities": nlp_result.get("entities"),
            }
        ) if include_llm_reasoning else {}

        credibility = self.scorer.score(
            clickbait_score=clickbait_result.score,
            source_reputation=source_reputation,
            evidence=evidence,
            similarity_score=self._average_similarity(evidence, similar_articles),
            sentiment_score=float(nlp_result.get("emotion_score", 0.0)),
            contradiction_score=contradiction_score,
            claim_count=len(claims),
            verified_claims=verified_claims,
            llm_reasoning=llm_reasoning,
        )

        analysis_id = self._persist_analysis(
            db=db,
            source_kind=source_kind,
            source_url=source_url,
            article_text=article_text,
            extracted_text=extracted_text,
            nlp_result=nlp_result,
            clickbait_result=clickbait_result.to_dict(),
            source_reputation=source_reputation.to_dict(),
            claims=claims,
            evidence=evidence,
            credibility=credibility.to_dict(),
            llm_reasoning=llm_reasoning,
            metadata={**(metadata or {}), **fetch_details},
        )

        response = {
            "id": analysis_id,
            "label": credibility.label,
            "credibility_score": credibility.credibility_score,
            "confidence_score": credibility.confidence_score,
            "clickbait_score": clickbait_result.score,
            "source_reputation_score": source_reputation.score,
            "evidence_score": credibility.component_scores["evidence"],
            "similarity_score": credibility.component_scores["similarity"],
            "sentiment_score": float(nlp_result.get("emotion_score", 0.0)),
            "explanation": credibility.explanation,
            "llm_reasoning": llm_reasoning if include_llm_reasoning else None,
            "claims": [claim.to_dict() for claim in claims],
            "evidence": [match.to_dict() for match in evidence],
            "similar_articles": similar_articles,
            "source_reputation": source_reputation.to_dict(),
            "entities": nlp_result.get("entities", []),
            "keywords": nlp_result.get("keywords", []),
            "readability_score": float(nlp_result.get("readability_score", 0.0)),
            "language": str(nlp_result.get("language", "unknown")),
            "created_at": credibility.signals.get("source_reputation", {}).get("created_at") if False else None,
            "metadata": {"fetch_details": fetch_details, "analysis_id": analysis_id},
            "source_text": article_text,
            "extracted_text": extracted_text,
        }
        response["created_at"] = self._created_at(db, analysis_id)
        return response

    def analyze_url(self, url: str, db: Session | None = None, include_llm_reasoning: bool = True) -> dict[str, Any]:
        fetched = self._fetch_url_content(url)
        if fetched is None:
            raise ValueError("Unable to fetch URL content")
        return self.analyze_text(
            article_text=fetched.text,
            source_url=url,
            source_kind="url",
            include_llm_reasoning=include_llm_reasoning,
            metadata={"url_title": fetched.file_name, "url_type": fetched.file_type},
            db=db,
        )

    def analyze_file(self, *, file_bytes: bytes, filename: str | None, content_type: str | None, source_url: str | None = None, db: Session | None = None) -> dict[str, Any]:
        file_type = self._infer_file_type(filename, content_type)
        if file_type == "pdf":
            ocr_result = self.ocr.extract_from_pdf_bytes(file_bytes)
        elif file_type == "image":
            ocr_result = self.ocr.extract_from_image_bytes(file_bytes)
        else:
            raise ValueError("Unsupported file type. Use PDF or image input.")
        return self.analyze_text(
            article_text=ocr_result.text,
            source_url=source_url,
            source_kind=file_type,
            metadata={"file_name": filename, "file_type": file_type, "ocr_pages": ocr_result.pages, "ocr_confidence": ocr_result.confidence},
            db=db,
        )

    def fact_check(self, request: FactCheckRequest, db: Session | None = None) -> dict[str, Any]:
        analysis = self.analyze_text(
            article_text=request.claim,
            source_kind="article",
            include_similar_articles=True,
            include_evidence=True,
            metadata={"fact_check_mode": True, "context_text": request.context_text},
            db=db,
        )
        analysis["fact_check"] = {
            "claim": request.claim,
            "context_text": request.context_text,
        }
        return analysis

    def chat(self, message: str, context: list[dict[str, Any]] | None = None) -> dict[str, Any]:
        context = context or []
        response = self.llm.chat(message=message, context=context)
        return response

    def dashboard(self, db: Session) -> dict[str, Any]:
        metrics = self.analysis_repository.dashboard_metrics(db)
        recent = self.analysis_repository.list_recent(db, limit=10)
        trends = [
            {
                "id": record.id,
                "label": record.label,
                "score": record.credibility_score,
                "created_at": record.created_at,
            }
            for record in recent
        ]
        metrics["recent_trends"] = trends
        return metrics

    def report(self, db: Session, analysis_id: str) -> dict[str, Any]:
        record = self.analysis_repository.get_by_id(db, analysis_id)
        if record is None:
            raise ValueError("Analysis report not found")
        evidence = self.evidence_repository.list_by_analysis_id(db, analysis_id)
        response = {
            "id": record.id,
            "label": record.label,
            "credibility_score": record.credibility_score,
            "confidence_score": record.confidence_score,
            "clickbait_score": record.clickbait_score,
            "source_reputation_score": record.source_reputation_score,
            "evidence_score": record.evidence_score,
            "similarity_score": record.similarity_score,
            "sentiment_score": record.sentiment_score,
            "explanation": record.reasoning_json.get("explanation") if record.reasoning_json else "",
            "llm_reasoning": record.reasoning_json,
            "claims": record.claims_json or [],
            "evidence": [
                {
                    "claim_text": item.claim_text,
                    "source_title": item.source_title,
                    "source_url": item.source_url,
                    "source_domain": item.source_domain,
                    "snippet": item.snippet,
                    "similarity_score": item.similarity_score,
                    "trust_score": item.trust_score,
                    "verified": item.verified,
                }
                for item in evidence
            ],
            "similar_articles": record.metadata_json.get("similar_articles", []) if record.metadata_json else [],
            "source_reputation": record.metadata_json.get("source_reputation", {}) if record.metadata_json else {},
            "entities": record.metadata_json.get("entities", []) if record.metadata_json else [],
            "keywords": record.metadata_json.get("keywords", []) if record.metadata_json else [],
            "readability_score": record.metadata_json.get("readability_score", 0.0) if record.metadata_json else 0.0,
            "language": record.language or "unknown",
            "created_at": record.created_at,
            "source_text": record.input_text,
            "extracted_text": record.extracted_text,
            "metadata": record.metadata_json or {},
        }
        return response

    def list_history(self, db: Session, limit: int = 50, offset: int = 0) -> list[dict[str, Any]]:
        records = self.analysis_repository.list_recent(db, limit=limit, offset=offset)
        return [
            {
                "id": record.id,
                "title": (record.metadata_json or {}).get("title") or self._derived_title(record),
                "label": record.label,
                "classification": self._classification_from_label(record.label),
                "credibility_score": record.credibility_score,
                "confidence_score": record.confidence_score,
                "source_type": record.source_type,
                "source_url": record.source_url,
                "created_at": record.created_at,
            }
            for record in records
        ]

    def _persist_analysis(
        self,
        *,
        db: Session | None,
        source_kind: str,
        source_url: str | None,
        article_text: str,
        extracted_text: str,
        nlp_result: dict[str, Any],
        clickbait_result: dict[str, Any],
        source_reputation: dict[str, Any],
        claims: list[Claim],
        evidence: list[EvidenceMatch],
        credibility: dict[str, Any],
        llm_reasoning: dict[str, Any],
        metadata: dict[str, Any],
    ) -> str:
        if db is None:
            return "transient"
        record = AnalysisRecord(
            source_type=source_kind,
            input_text=article_text,
            source_url=source_url,
            extracted_text=extracted_text,
            language=str(nlp_result.get("language", "unknown")),
            label=credibility["label"],
            credibility_score=credibility["credibility_score"],
            confidence_score=credibility["confidence_score"],
            clickbait_score=clickbait_result["score"],
            source_reputation_score=source_reputation["score"],
            evidence_score=credibility["component_scores"]["evidence"],
            similarity_score=credibility["component_scores"]["similarity"],
            sentiment_score=float(nlp_result.get("emotion_score", 0.0)),
            status=AnalysisStatus.completed.value,
            reasoning_json={**llm_reasoning, "explanation": credibility["explanation"]},
            claims_json=[claim.to_dict() for claim in claims],
            metadata_json={
                **metadata,
                "source_reputation": source_reputation,
                "similar_articles": self.evidence_retriever.similar_articles(extracted_text, top_k=5),
                "entities": nlp_result.get("entities", []),
                "keywords": nlp_result.get("keywords", []),
                "readability_score": nlp_result.get("readability_score", 0.0),
            },
        )
        self.analysis_repository.create(db, record)
        self.evidence_repository.create_many(db, record.id, evidence)
        self.audit_repository.log(
            db,
            actor_id=None,
            action="analysis.completed",
            endpoint="/api/v1/analyze",
            method="POST",
            status_code=200,
            details=json.dumps({"analysis_id": record.id, "label": record.label}),
        )
        return record.id

    def _created_at(self, db: Session | None, analysis_id: str):
        if db is None or analysis_id == "transient":
            return None
        record = self.analysis_repository.get_by_id(db, analysis_id)
        return record.created_at if record else None

    def _fetch_url_content(self, url: str) -> IngestedContent | None:
        try:
            response = requests.get(url, timeout=15, headers={"User-Agent": "Mozilla/5.0 FakeNewsVerifier/1.0"})
            response.raise_for_status()
        except Exception:
            return None
        html = response.text
        soup = BeautifulSoup(html, "html.parser")
        for tag in soup(["script", "style", "noscript"]):
            tag.decompose()
        title_tag = soup.find("title")
        title = title_tag.get_text(strip=True) if title_tag else urlparse(url).netloc
        paragraphs = [paragraph.get_text(" ", strip=True) for paragraph in soup.find_all("p")]
        if not paragraphs:
            paragraphs = [soup.get_text(" ", strip=True)]
        text = "\n".join(paragraphs).strip()
        if len(text) < 120:
            text = soup.get_text(" ", strip=True)
        return IngestedContent(text=text, file_name=title, file_type="html")

    def _infer_file_type(self, filename: str | None, content_type: str | None) -> str:
        lowered_name = (filename or "").lower()
        lowered_type = (content_type or "").lower()
        if lowered_type.startswith("application/pdf") or lowered_name.endswith(".pdf"):
            return "pdf"
        if lowered_type.startswith("image/") or lowered_name.endswith((".png", ".jpg", ".jpeg", ".webp", ".tiff", ".bmp")):
            return "image"
        return "unknown"

    def _average_similarity(self, evidence: list[EvidenceMatch], similar_articles: list[dict[str, Any]]) -> float:
        scores = [match.similarity_score for match in evidence] + [float(article.get("similarity_score", 0.0)) for article in similar_articles]
        if not scores:
            return 0.0
        return round(sum(scores) / len(scores), 4)

    def _derived_title(self, record: AnalysisRecord) -> str:
        text = (record.input_text or record.extracted_text or record.source_url or "Analysis report").strip()
        if not text:
            return "Analysis report"
        sentence = split_sentences(text)[:1]
        headline = sentence[0] if sentence else text
        return headline[:120]

    def _classification_from_label(self, label: str | None) -> str:
        if not label:
            return "mixed"
        lowered = label.lower()
        if lowered in {"fake", "real", "misleading"}:
            return lowered
        return "mixed"
