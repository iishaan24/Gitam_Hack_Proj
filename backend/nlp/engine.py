from __future__ import annotations

from dataclasses import dataclass, asdict
import re
from typing import Any
from urllib.parse import quote_plus

import requests
from langdetect import LangDetectException, detect
from textstat import textstat

from backend.utils.text import clean_text, keyword_candidates, split_sentences, tokenize

try:
    import spacy
except Exception:  # pragma: no cover - optional import safety
    spacy = None

try:
    from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer
except Exception:  # pragma: no cover - optional import safety
    SentimentIntensityAnalyzer = None


@dataclass(slots=True)
class EntityLink:
    text: str
    label: str
    canonical_name: str | None
    canonical_url: str | None
    confidence: float

    def to_dict(self) -> dict[str, object]:
        return asdict(self)


class NlpEngine:
    def __init__(self, spacy_model: str = "en_core_web_sm") -> None:
        self._sentiment = SentimentIntensityAnalyzer() if SentimentIntensityAnalyzer else None
        self._nlp = self._load_model(spacy_model)

    def _load_model(self, model_name: str):
        if spacy is None:
            return None
        try:
            return spacy.load(model_name)
        except Exception:
            model = spacy.blank("en")
            if "sentencizer" not in model.pipe_names:
                model.add_pipe("sentencizer")
            return model

    def analyze(self, text: str) -> dict[str, Any]:
        cleaned = clean_text(text)
        sentences = split_sentences(cleaned)
        tokens = tokenize(cleaned)
        doc = self._nlp(cleaned) if self._nlp else None

        entities = self._extract_entities(doc, cleaned)
        pos_tags = self._extract_pos(doc, tokens)
        summary = self._summarize(sentences)
        keywords = keyword_candidates(cleaned, limit=12)
        language = self._detect_language(cleaned)
        readability = self._readability_score(cleaned)
        emotion = self._emotion_score(cleaned)

        return {
            "cleaned_text": cleaned,
            "sentences": sentences,
            "tokens": tokens,
            "entities": [entity.to_dict() for entity in entities],
            "pos_tags": pos_tags,
            "summary": summary,
            "keywords": keywords,
            "language": language,
            "readability_score": readability,
            "emotion_score": emotion,
        }

    def _extract_entities(self, doc, cleaned: str) -> list[EntityLink]:
        entities: list[EntityLink] = []
        if doc is not None and getattr(doc, "ents", None):
            for entity in doc.ents:
                canonical_name, canonical_url, confidence = self._link_entity(entity.text)
                entities.append(
                    EntityLink(
                        text=entity.text,
                        label=entity.label_,
                        canonical_name=canonical_name,
                        canonical_url=canonical_url,
                        confidence=confidence,
                    )
                )
        else:
            pattern = re.compile(r"\b([A-Z][a-z]+(?:\s+[A-Z][a-z]+){0,3})\b")
            for match in pattern.finditer(cleaned):
                text = match.group(1)
                if len(text) < 3:
                    continue
                canonical_name, canonical_url, confidence = self._link_entity(text)
                entities.append(
                    EntityLink(
                        text=text,
                        label="PROPN",
                        canonical_name=canonical_name,
                        canonical_url=canonical_url,
                        confidence=confidence,
                    )
                )
        unique: dict[str, EntityLink] = {}
        for entity in entities:
            unique.setdefault(entity.text.lower(), entity)
        return list(unique.values())

    def _extract_pos(self, doc, tokens: list[str]) -> list[dict[str, Any]]:
        if doc is None:
            return [{"token": token, "pos": "X"} for token in tokens[:40]]
        payload: list[dict[str, Any]] = []
        for token in doc[:40]:
            payload.append({"token": token.text, "pos": token.pos_ or "X", "dep": token.dep_ or ""})
        return payload

    def _summarize(self, sentences: list[str], limit: int = 3) -> str:
        if not sentences:
            return ""
        if len(sentences) <= limit:
            return " ".join(sentences)
        ranked = sorted(
            sentences,
            key=lambda sentence: (len(sentence.split()), sum(token.isalpha() for token in sentence) / max(1, len(sentence))),
            reverse=True,
        )
        return " ".join(ranked[:limit])

    def _detect_language(self, text: str) -> str:
        try:
            return detect(text) if text.strip() else "unknown"
        except LangDetectException:
            return "unknown"

    def _readability_score(self, text: str) -> float:
        if not text.strip():
            return 0.0
        try:
            return float(textstat.flesch_reading_ease(text))
        except Exception:
            return 0.0

    def _emotion_score(self, text: str) -> float:
        if not text.strip():
            return 0.0
        if self._sentiment is not None:
            scores = self._sentiment.polarity_scores(text)
            return float(scores.get("compound", 0.0))
        positive = {"good", "great", "excellent", "positive", "support", "win", "safe"}
        negative = {"bad", "fake", "false", "danger", "risk", "harm", "worry", "fear"}
        words = tokenize(text)
        if not words:
            return 0.0
        polarity = sum(1 for word in words if word in positive) - sum(1 for word in words if word in negative)
        return max(-1.0, min(1.0, polarity / len(words) * 10))

    def _link_entity(self, entity_text: str) -> tuple[str | None, str | None, float]:
        query = quote_plus(entity_text)
        url = f"https://www.wikidata.org/w/api.php?action=wbsearchentities&language=en&format=json&search={query}"
        try:
            response = requests.get(url, timeout=3)
            response.raise_for_status()
            payload = response.json()
            results = payload.get("search", [])
            if results:
                result = results[0]
                canonical_name = result.get("label")
                wikidata_id = result.get("id")
                canonical_url = f"https://www.wikidata.org/wiki/{wikidata_id}" if wikidata_id else None
                confidence = float(result.get("match", {}).get("score", 0.7))
                return canonical_name, canonical_url, confidence
        except Exception:
            pass
        return entity_text, f"https://en.wikipedia.org/wiki/{query}", 0.35
