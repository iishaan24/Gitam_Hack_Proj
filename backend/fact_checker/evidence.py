from __future__ import annotations

import json
from dataclasses import dataclass, asdict
from pathlib import Path
from typing import Any
from urllib.parse import urlparse

from backend.config import get_settings
from backend.fact_checker.claims import Claim
from backend.vector.embeddings import EmbeddingProvider
from backend.vector.store import FaissVectorStore, VectorDocument

settings = get_settings()


@dataclass(slots=True)
class EvidenceMatch:
    claim_text: str
    source_title: str
    source_url: str
    source_domain: str
    snippet: str
    similarity_score: float
    trust_score: float
    verified: bool

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


class EvidenceRetriever:
    def __init__(self, corpus_path: Path | None = None) -> None:
        self.corpus_path = corpus_path or settings.trusted_corpus_path
        self.embeddings = EmbeddingProvider()
        self.store = FaissVectorStore(settings.faiss_index_path, settings.faiss_metadata_path, self.embeddings)
        self._ensure_seed_index()

    def _ensure_seed_index(self) -> None:
        if self.store.documents:
            return
        documents = self._load_seed_documents()
        if documents:
            self.store.rebuild(documents)

    def _load_seed_documents(self) -> list[VectorDocument]:
        if not self.corpus_path.exists():
            return []
        raw = json.loads(self.corpus_path.read_text(encoding="utf-8"))
        documents: list[VectorDocument] = []
        for index, item in enumerate(raw):
            documents.append(
                VectorDocument(
                    id=item.get("id") or f"seed-{index}",
                    title=item["title"],
                    source=item["source"],
                    domain=item["domain"],
                    url=item["url"],
                    content=item["content"],
                    summary=item.get("summary"),
                    published_at=item.get("published_at"),
                    trust_score=float(item.get("trust_score", 85.0)),
                    metadata={"category": item.get("category", "trusted")},
                )
            )
        return documents

    def search_claim(self, claim: Claim, top_k: int = 5) -> list[EvidenceMatch]:
        query = f"{claim.subject or ''} {claim.predicate or ''} {claim.object or ''} {claim.text}".strip()
        results = self.store.search(query, top_k=top_k)
        matches: list[EvidenceMatch] = []
        for result in results:
            document = result["document"]
            score = float(result["score"])
            trust_score = float(document.get("trust_score", 80.0))
            verified = score >= 0.58 and trust_score >= 70.0
            matches.append(
                EvidenceMatch(
                    claim_text=claim.text,
                    source_title=document["title"],
                    source_url=document["url"],
                    source_domain=document["domain"],
                    snippet=document.get("summary") or document.get("content", "")[:280],
                    similarity_score=round(score, 4),
                    trust_score=round(trust_score, 2),
                    verified=verified,
                )
            )
        return matches

    def search_many(self, claims: list[Claim], top_k: int = 5) -> list[EvidenceMatch]:
        matches: list[EvidenceMatch] = []
        for claim in claims:
            matches.extend(self.search_claim(claim, top_k=top_k))
        unique: list[EvidenceMatch] = []
        seen: set[tuple[str, str]] = set()
        for match in matches:
            key = (match.claim_text.lower(), match.source_url)
            if key in seen:
                continue
            seen.add(key)
            unique.append(match)
        return unique

    def similar_articles(self, text: str, top_k: int = 5) -> list[dict[str, Any]]:
        results = self.store.search(text, top_k=top_k)
        return [result["document"] | {"similarity_score": float(result["score"])} for result in results]
