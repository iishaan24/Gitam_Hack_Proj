from __future__ import annotations

from dataclasses import dataclass, asdict
from typing import Any

from backend.fact_checker.claims import Claim
from backend.fact_checker.evidence import EvidenceMatch


@dataclass(slots=True)
class VerificationOutcome:
    claim: Claim
    evidence: list[EvidenceMatch]
    status: str
    contradiction_score: float
    support_score: float

    def to_dict(self) -> dict[str, Any]:
        return {
            "claim": self.claim.to_dict(),
            "evidence": [item.to_dict() for item in self.evidence],
            "status": self.status,
            "contradiction_score": self.contradiction_score,
            "support_score": self.support_score,
        }


class VerificationEngine:
    def verify(self, claims: list[Claim], evidence: list[EvidenceMatch]) -> tuple[list[VerificationOutcome], float, float]:
        outcomes: list[VerificationOutcome] = []
        support_total = 0.0
        contradiction_total = 0.0
        for claim in claims:
            claim_matches = [item for item in evidence if item.claim_text == claim.text]
            support_score = 0.0
            contradiction_score = 0.0
            for match in claim_matches:
                support_score = max(support_score, match.similarity_score * (match.trust_score / 100.0))
                contradiction_score = max(contradiction_score, self._contradiction_hint(claim, match))
            if support_score >= 0.7:
                status = "verified"
            elif contradiction_score >= 0.55:
                status = "contradicted"
            else:
                status = "unverified"
            support_total += support_score
            contradiction_total += contradiction_score
            outcomes.append(
                VerificationOutcome(
                    claim=claim,
                    evidence=claim_matches,
                    status=status,
                    contradiction_score=round(contradiction_score, 4),
                    support_score=round(support_score, 4),
                )
            )
        if claims:
            support_total /= len(claims)
            contradiction_total /= len(claims)
        return outcomes, round(support_total, 4), round(contradiction_total, 4)

    def _contradiction_hint(self, claim: Claim, match: EvidenceMatch) -> float:
        claim_tokens = set((claim.subject or "").lower().split()) | set((claim.object or "").lower().split())
        snippet = match.snippet.lower()
        hints = ["false", "debunk", "not true", "hoax", "misleading", "incorrect", "no evidence", "does not"]
        contradiction = 0.0
        if any(hint in snippet for hint in hints):
            contradiction += 0.6
        if claim_tokens and not any(token in snippet for token in claim_tokens):
            contradiction += 0.15
        return min(1.0, contradiction)
