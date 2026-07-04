from __future__ import annotations

from dataclasses import dataclass, asdict
from typing import Any

from backend.fact_checker.claims import Claim
from backend.fact_checker.evidence import EvidenceMatch
from backend.services.source_reputation import SourceReputation


@dataclass(slots=True)
class CredibilityResult:
    credibility_score: float
    confidence_score: float
    label: str
    explanation: str
    component_scores: dict[str, float]
    signals: dict[str, Any]

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


class CredibilityScorer:
    def score(
        self,
        *,
        clickbait_score: float,
        source_reputation: SourceReputation,
        evidence: list[EvidenceMatch],
        similarity_score: float,
        sentiment_score: float,
        contradiction_score: float,
        claim_count: int,
        verified_claims: int,
        llm_reasoning: dict[str, Any] | None = None,
    ) -> CredibilityResult:
        evidence_signal = self._normalize_evidence(evidence)
        claim_verification = verified_claims / max(1, claim_count)
        source_signal = source_reputation.score / 100.0
        clickbait_penalty = 1.0 - min(1.0, clickbait_score / 100.0)
        sentiment_penalty = 1.0 - min(1.0, abs(sentiment_score))
        contradiction_penalty = 1.0 - min(1.0, contradiction_score)
        similarity_signal = min(1.0, similarity_score)
        llm_signal = self._llm_signal(llm_reasoning)

        credibility = (
            evidence_signal * 0.30
            + source_signal * 0.20
            + claim_verification * 0.20
            + similarity_signal * 0.10
            + clickbait_penalty * 0.05
            + sentiment_penalty * 0.05
            + contradiction_penalty * 0.05
            + llm_signal * 0.05
        ) * 100.0

        credibility = max(0.0, min(100.0, credibility))
        confidence = self._confidence(
            evidence_signal=evidence_signal,
            source_signal=source_signal,
            claim_verification=claim_verification,
            contradiction_penalty=contradiction_penalty,
            llm_signal=llm_signal,
        )

        if credibility >= 75.0:
            label = "Real"
        elif credibility >= 45.0:
            label = "Misleading"
        else:
            label = "Fake"

        explanation = self._build_explanation(
            label=label,
            credibility=credibility,
            confidence=confidence,
            source_reputation=source_reputation,
            clickbait_score=clickbait_score,
            evidence=evidence,
            contradiction_score=contradiction_score,
            similarity_score=similarity_score,
            llm_reasoning=llm_reasoning or {},
        )

        component_scores = {
            "evidence": round(evidence_signal * 100.0, 2),
            "source": round(source_signal * 100.0, 2),
            "claims": round(claim_verification * 100.0, 2),
            "similarity": round(similarity_signal * 100.0, 2),
            "clickbait_penalty": round(clickbait_penalty * 100.0, 2),
            "sentiment_penalty": round(sentiment_penalty * 100.0, 2),
            "contradiction_penalty": round(contradiction_penalty * 100.0, 2),
            "llm": round(llm_signal * 100.0, 2),
        }
        signals = {
            "source_reputation": source_reputation.to_dict(),
            "llm_reasoning": llm_reasoning or {},
            "evidence_count": len(evidence),
            "verified_claims": verified_claims,
            "claim_count": claim_count,
        }
        return CredibilityResult(
            credibility_score=round(credibility, 2),
            confidence_score=round(confidence, 2),
            label=label,
            explanation=explanation,
            component_scores=component_scores,
            signals=signals,
        )

    def _normalize_evidence(self, evidence: list[EvidenceMatch]) -> float:
        if not evidence:
            return 0.15
        coverage = sum(match.similarity_score * (match.trust_score / 100.0) for match in evidence) / len(evidence)
        return max(0.0, min(1.0, coverage))

    def _llm_signal(self, llm_reasoning: dict[str, Any] | None) -> float:
        if not llm_reasoning:
            return 0.45
        verdict = str(llm_reasoning.get("verdict", "")).lower()
        support = float(llm_reasoning.get("support_score", 0.0))
        contradiction = float(llm_reasoning.get("contradiction_score", 0.0))
        if verdict == "supported":
            return max(0.35, min(1.0, support + (1.0 - contradiction) * 0.5))
        if verdict == "questionable":
            return max(0.2, min(0.8, support * 0.8))
        return max(0.05, min(0.55, support * 0.5))

    def _confidence(self, *, evidence_signal: float, source_signal: float, claim_verification: float, contradiction_penalty: float, llm_signal: float) -> float:
        raw = evidence_signal * 0.30 + source_signal * 0.25 + claim_verification * 0.20 + contradiction_penalty * 0.15 + llm_signal * 0.10
        return max(0.0, min(1.0, raw)) * 100.0

    def _build_explanation(
        self,
        *,
        label: str,
        credibility: float,
        confidence: float,
        source_reputation: SourceReputation,
        clickbait_score: float,
        evidence: list[EvidenceMatch],
        contradiction_score: float,
        similarity_score: float,
        llm_reasoning: dict[str, Any],
    ) -> str:
        evidence_count = len(evidence)
        strongest_source = evidence[0].source_title if evidence else "no trusted source match"
        return (
            f"Classification: {label}. Credibility score {credibility:.2f}/100 with confidence {confidence:.2f}/100. "
            f"Source reputation for {source_reputation.domain or 'unknown'} is {source_reputation.score:.2f}/100. "
            f"Clickbait score is {clickbait_score:.2f}/100. Evidence coverage across {evidence_count} match(es) points to {strongest_source}. "
            f"Semantic similarity is {similarity_score:.2f}. Contradiction signal is {contradiction_score:.2f}. "
            f"LLM verdict: {llm_reasoning.get('verdict', 'n/a')}. The decision is evidence-led, not style-led."
        )
