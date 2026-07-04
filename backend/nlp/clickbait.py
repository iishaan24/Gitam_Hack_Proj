from __future__ import annotations

from dataclasses import dataclass, asdict
import re
from typing import Iterable

from backend.utils.text import clean_text, tokenize

ALL_CAPS_RE = re.compile(r"\b[A-Z]{4,}\b")
EMOTIONAL_WORDS = {
    "shocking",
    "amazing",
    "surprising",
    "incredible",
    "bizarre",
    "outrageous",
    "must-see",
    "explosive",
    "unbelievable",
    "secret",
    "urgent",
    "viral",
    "warning",
    "exclusive",
}
CURIOSITY_PHRASES = {
    "you won't believe",
    "what happened next",
    "the reason why",
    "this is why",
    "here's what",
    "find out",
    "the truth about",
}


@dataclass(slots=True)
class ClickbaitAnalysis:
    score: float
    label: str
    features: dict[str, float]
    reasons: list[str]

    def to_dict(self) -> dict[str, object]:
        return asdict(self)


class ClickbaitDetector:
    def analyze(self, text: str) -> ClickbaitAnalysis:
        normalized = clean_text(text)
        lowered = normalized.lower()
        words = tokenize(normalized)

        caps_hits = len(ALL_CAPS_RE.findall(normalized))
        question_marks = normalized.count("?")
        exclamation_marks = normalized.count("!")
        emotional_hits = sum(1 for word in words if word in EMOTIONAL_WORDS)
        curiosity_hits = sum(1 for phrase in CURIOSITY_PHRASES if phrase in lowered)
        avg_word_length = sum(len(word) for word in words) / max(1, len(words))
        title_length = len(words)

        score = 0.0
        score += min(caps_hits * 12.0, 24.0)
        score += min(question_marks * 10.0, 20.0)
        score += min(exclamation_marks * 8.0, 16.0)
        score += min(emotional_hits * 8.0, 24.0)
        score += min(curiosity_hits * 14.0, 28.0)
        if title_length <= 12:
            score += 6.0
        if avg_word_length < 4.5:
            score += 4.0

        score = max(0.0, min(100.0, score))
        if score >= 65:
            label = "high"
        elif score >= 35:
            label = "moderate"
        else:
            label = "low"

        reasons: list[str] = []
        if caps_hits:
            reasons.append(f"{caps_hits} all-caps trigger(s) detected")
        if question_marks:
            reasons.append(f"{question_marks} question mark(s) detected")
        if exclamation_marks:
            reasons.append(f"{exclamation_marks} exclamation mark(s) detected")
        if emotional_hits:
            reasons.append(f"{emotional_hits} emotional word(s) detected")
        if curiosity_hits:
            reasons.append("curiosity-gap phrasing detected")
        if title_length <= 12:
            reasons.append("headline is short and attention-driven")

        features = {
            "all_caps": float(caps_hits),
            "question_marks": float(question_marks),
            "exclamation_marks": float(exclamation_marks),
            "emotional_words": float(emotional_hits),
            "curiosity_phrases": float(curiosity_hits),
            "average_word_length": float(avg_word_length),
            "headline_length": float(title_length),
        }
        return ClickbaitAnalysis(score=score, label=label, features=features, reasons=reasons)
