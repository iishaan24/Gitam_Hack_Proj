from backend.services.source_reputation import SourceReputationService


def test_source_reputation_prefers_trusted_domains() -> None:
    service = SourceReputationService()
    result = service.analyze("https://www.nasa.gov/moon/")

    assert result.domain == "nasa.gov"
    assert result.score >= 90
    assert result.https is True
