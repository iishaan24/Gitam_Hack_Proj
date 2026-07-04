from __future__ import annotations

import hashlib
from functools import lru_cache
from typing import Iterable

import numpy as np

try:
    from sentence_transformers import SentenceTransformer
except Exception:  # pragma: no cover - optional import safety
    SentenceTransformer = None


class EmbeddingProvider:
    def __init__(self, model_name: str = "all-MiniLM-L6-v2", dimension: int = 384) -> None:
        self.model_name = model_name
        self.dimension = dimension
        self._model = self._load_model()

    def _load_model(self):
        if SentenceTransformer is None:
            return None
        try:
            return SentenceTransformer(self.model_name)
        except Exception:
            return None

    def embed(self, texts: Iterable[str]) -> np.ndarray:
        text_list = list(texts)
        if not text_list:
            return np.zeros((0, self.dimension), dtype=np.float32)
        if self._model is not None:
            vectors = self._model.encode(text_list, normalize_embeddings=True, convert_to_numpy=True)
            return np.asarray(vectors, dtype=np.float32)
        return np.vstack([self._hash_embed(text) for text in text_list])

    def embed_one(self, text: str) -> np.ndarray:
        return self.embed([text])[0]

    def _hash_embed(self, text: str) -> np.ndarray:
        vector = np.zeros(self.dimension, dtype=np.float32)
        for token in text.lower().split():
            digest = hashlib.sha256(token.encode("utf-8")).digest()
            for index in range(0, len(digest), 4):
                bucket = int.from_bytes(digest[index:index + 4], "little", signed=False) % self.dimension
                vector[bucket] += 1.0
        norm = np.linalg.norm(vector)
        if norm:
            vector /= norm
        return vector
