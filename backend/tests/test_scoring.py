from backend.fact_checker.evidence import EvidenceMatch
from backend.services.credibility import CredibilityScorer
from backend.services.source_reputation import SourceReputation


def test_credibility_scorer_rewards_strong_evidence_and_trusted_source() -> None:
    scorer = CredibilityScorer()
    source = SourceReputation(
        url="https://www.cdc.gov/vaccinesafety/concerns/autism.html",
        domain="cdc.gov",
        https=True,
        domain_age_years=20.0,
        score=98.0,
        publisher="cdc.gov",
        reasons=["Trusted domain"],
        blacklisted=False,
    )
    evidence = [
        EvidenceMatch(
            claim_text="Vaccines do not cause autism.",
            source_title="Vaccines do not cause autism",
            source_url="https://www.cdc.gov/vaccinesafety/concerns/autism.html",
            source_domain="cdc.gov",
            snippet="Studies have shown no link between vaccines and autism.",
            similarity_score=0.92,
            trust_score=98.0,
            verified=True,
        )
    ]

    result = scorer.score(
        clickbait_score=4.0,
        source_reputation=source,
        evidence=evidence,
        similarity_score=0.9,
        sentiment_score=0.1,
        contradiction_score=0.05,
        claim_count=1,
        verified_claims=1,
        llm_reasoning={"verdict": "supported", "support_score": 0.9, "contradiction_score": 0.05},
    )

    assert result.label == "Real"
    assert result.credibility_score >= 75.0
    assert result.confidence_score >= 60.0
