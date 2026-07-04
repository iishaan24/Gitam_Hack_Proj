from __future__ import annotations

from dataclasses import dataclass, asdict
import re
from typing import Any

from backend.utils.text import clean_text, split_sentences

try:
    import spacy
except Exception:  # pragma: no cover - optional import safety
    spacy = None


CLAIM_RE = re.compile(
    r"^(?P<subject>[A-Z][A-Za-z0-9\s'\-]{1,80}?)\s+(?P<predicate>is|are|was|were|has|have|had|can|will|says|said|claims|claimed|announced|announces|reveals|revealed|shows|showed|causes|caused|contains|contain|equals|equal to|supports|supported)\s+(?P<object>.+)$",
    re.IGNORECASE,
)


@dataclass(slots=True)
class Claim:
    text: str
    subject: str | None
    predicate: str | None
    object: str | None
    confidence: float

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


class ClaimExtractor:
    def __init__(self, spacy_model: str = "en_core_web_sm") -> None:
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

    def extract(self, text: str) -> list[Claim]:
        cleaned = clean_text(text)
        if not cleaned:
            return []
        claims: list[Claim] = []
        if self._nlp is not None:
            doc = self._nlp(cleaned)
            for sentence in doc.sents:
                sentence_text = sentence.text.strip()
                claim = self._extract_from_sentence(sentence_text, sentence)
                if claim is not None:
                    claims.append(claim)
        else:
            for sentence_text in split_sentences(cleaned):
                claim = self._extract_from_sentence(sentence_text, None)
                if claim is not None:
                    claims.append(claim)
        return self._deduplicate(claims)

    def _extract_from_sentence(self, sentence_text: str, sentence) -> Claim | None:
        if len(sentence_text.split()) < 4:
            return None
        subject = predicate = obj = None
        confidence = 0.45

        if sentence is not None and getattr(sentence, "root", None) is not None:
            root = sentence.root
            subject_token = self._find_child(root, {"nsubj", "nsubjpass"})
            object_token = self._find_child(root, {"dobj", "obj", "attr", "pobj", "ccomp", "acomp"})
            if subject_token is not None:
                subject = subject_token.text.strip()
                confidence += 0.18
            if root is not None:
                predicate = root.lemma_.strip() or root.text.strip()
                confidence += 0.12
            if object_token is not None:
                obj = object_token.text.strip()
                confidence += 0.18
        if subject is None or predicate is None or obj is None:
            match = CLAIM_RE.match(sentence_text)
            if match:
                subject = subject or match.group("subject").strip()
                predicate = predicate or match.group("predicate").strip()
                obj = obj or match.group("object").strip().rstrip(".")
                confidence += 0.2
        if subject is None and predicate is None and obj is None:
            if not self._looks_like_fact(sentence_text):
                return None
            predicate = "states"
            obj = sentence_text.rstrip(".")
            confidence = 0.42
        confidence = max(0.2, min(0.99, confidence))
        return Claim(text=sentence_text.rstrip("."), subject=subject, predicate=predicate, object=obj, confidence=confidence)

    def _find_child(self, token, labels: set[str]):
        for child in getattr(token, "children", []):
            if getattr(child, "dep_", None) in labels:
                return child
        return None

    def _looks_like_fact(self, sentence_text: str) -> bool:
        lowered = sentence_text.lower()
        factual_markers = [" is ", " are ", " was ", " were ", " has ", " have ", "%", "million", "billion", "today", "according to"]
        return any(marker in lowered for marker in factual_markers) or bool(re.search(r"\b\d+\b", sentence_text))

    def _deduplicate(self, claims: list[Claim]) -> list[Claim]:
        seen: set[str] = set()
        result: list[Claim] = []
        for claim in claims:
            fingerprint = claim.text.lower().strip()
            if fingerprint in seen:
                continue
            seen.add(fingerprint)
            result.append(claim)
        return result
