from backend.fact_checker.claims import ClaimExtractor


def test_claim_extractor_handles_simple_factual_statement() -> None:
    extractor = ClaimExtractor()
    claims = extractor.extract("The Earth has two moons.")

    assert claims
    assert claims[0].subject is not None
    assert claims[0].predicate is not None
    assert claims[0].object is not None
    assert "moon" in claims[0].object.lower()
