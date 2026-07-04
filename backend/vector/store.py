from __future__ import annotations

import json
from dataclasses import asdict, dataclass
from datetime import datetime
from pathlib import Path
from typing import Any, Iterable

import faiss
import numpy as np

from backend.vector.embeddings import EmbeddingProvider


@dataclass(slots=True)
class VectorDocument:
    id: str
    title: str
    source: str
    domain: str
    url: str
    content: str
    summary: str | None = None
    published_at: str | None = None
    trust_score: float = 0.0
    metadata: dict[str, Any] | None = None

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


class FaissVectorStore:
    def __init__(self, index_path: Path, metadata_path: Path, embeddings: EmbeddingProvider | None = None) -> None:
        self.index_path = index_path
        self.metadata_path = metadata_path
        self.embeddings = embeddings or EmbeddingProvider()
        self.documents: list[VectorDocument] = []
        self.index: faiss.Index | None = None
        self.index_path.parent.mkdir(parents=True, exist_ok=True)
        self.metadata_path.parent.mkdir(parents=True, exist_ok=True)
        self.load()

    def load(self) -> None:
        if self.index_path.exists() and self.metadata_path.exists():
            self.index = faiss.read_index(str(self.index_path))
            metadata = json.loads(self.metadata_path.read_text(encoding="utf-8"))
            self.documents = [VectorDocument(**item) for item in metadata]
            return
        self.index = None
        self.documents = []

    def save(self) -> None:
        if self.index is not None:
            faiss.write_index(self.index, str(self.index_path))
        payload = [document.to_dict() for document in self.documents]
        self.metadata_path.write_text(json.dumps(payload, indent=2), encoding="utf-8")

    def rebuild(self, documents: Iterable[VectorDocument]) -> None:
        self.documents = list(documents)
        if not self.documents:
            self.index = None
            self.save()
            return
        vectors = self.embeddings.embed([self._document_text(document) for document in self.documents])
        vectors = self._normalize(vectors)
        dimension = vectors.shape[1]
        self.index = faiss.IndexFlatIP(dimension)
        self.index.add(vectors)
        self.save()

    def add_documents(self, documents: Iterable[VectorDocument]) -> None:
        combined = self.documents + list(documents)
        self.rebuild(combined)

    def search(self, query: str, top_k: int = 5) -> list[dict[str, Any]]:
        if self.index is None or not self.documents:
            return []
        vector = self._normalize(self.embeddings.embed([query]))
        scores, indices = self.index.search(vector, min(top_k, len(self.documents)))
        results: list[dict[str, Any]] = []
        for score, index in zip(scores[0], indices[0]):
            if index < 0 or index >= len(self.documents):
                continue
            document = self.documents[index]
            results.append(
                {
                    "score": float(score),
                    "document": document.to_dict(),
                }
            )
        return results

    def _document_text(self, document: VectorDocument) -> str:
        parts = [document.title, document.summary or "", document.content, document.source, document.domain]
        return " \n".join(part for part in parts if part)

    def _normalize(self, vectors: np.ndarray) -> np.ndarray:
        norms = np.linalg.norm(vectors, axis=1, keepdims=True)
        norms[norms == 0] = 1.0
        return (vectors / norms).astype(np.float32)
