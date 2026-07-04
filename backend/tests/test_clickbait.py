from backend.nlp.clickbait import ClickbaitDetector


def test_clickbait_detector_flags_attention_headline() -> None:
    detector = ClickbaitDetector()
    result = detector.analyze("SHOCKING: You won't believe what happened next!!!")

    assert result.score >= 65
    assert result.label == "high"
    assert any("clickbait" in reason.lower() or "curiosity" in reason.lower() for reason in result.reasons)
