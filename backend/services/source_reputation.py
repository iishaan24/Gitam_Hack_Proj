from __future__ import annotations

from dataclasses import dataclass, asdict
from datetime import datetime, timezone
from urllib.parse import urlparse

try:
    import whois
except Exception:  # pragma: no cover - optional import safety
    whois = None

KNOWN_REPUTABLE_DOMAINS = {
    "reuters.com": 96,
    "apnews.com": 95,
    "bbc.com": 92,
    "bbc.co.uk": 92,
    "who.int": 98,
    "cdc.gov": 97,
    "nih.gov": 96,
    "nasa.gov": 97,
    "noaa.gov": 96,
    "nature.com": 93,
    "science.org": 93,
    "factcheck.org": 92,
    "snopes.com": 90,
}

SUSPICIOUS_HINTS = {
    "breaking-now",
    "viral",
    "shocking",
    "clickbait",
    "fake-news",
    "unverified",
}

BLACKLIST_HINTS = {
    ".ru",
    ".tk",
    ".top",
    ".xyz",
    ".click",
}


@dataclass(slots=True)
class SourceReputation:
    url: str
    domain: str
    https: bool
    domain_age_years: float | None
    score: float
    publisher: str
    reasons: list[str]
    blacklisted: bool = False

    def to_dict(self) -> dict[str, object]:
        return asdict(self)


class SourceReputationService:
    def analyze(self, url: str | None) -> SourceReputation:
        if not url:
            return SourceReputation(url="", domain="", https=False, domain_age_years=None, score=25.0, publisher="unknown", reasons=["No URL provided"], blacklisted=False)
        parsed = urlparse(url)
        domain = parsed.netloc.lower().split(":")[0]
        https = parsed.scheme.lower() == "https"
        reasons: list[str] = []
        score = 50.0
        blacklisted = False

        if https:
            score += 10.0
        else:
            reasons.append("URL does not use HTTPS")
            score -= 15.0

        normalized_domain = domain.removeprefix("www.")
        if normalized_domain in KNOWN_REPUTABLE_DOMAINS:
            score = max(score, float(KNOWN_REPUTABLE_DOMAINS[normalized_domain]))
            reasons.append("Domain is in the trusted media allowlist")
            publisher = normalized_domain
        else:
            publisher = normalized_domain or "unknown"

        if any(hint in normalized_domain for hint in SUSPICIOUS_HINTS):
            score -= 10.0
            reasons.append("Domain name contains a suspicious trust hint")
        if any(normalized_domain.endswith(hint) for hint in BLACKLIST_HINTS):
            score -= 20.0
            reasons.append("Domain suffix is commonly associated with low-trust sites")
            blacklisted = True

        domain_age_years = self._domain_age_years(domain)
        if domain_age_years is not None:
            if domain_age_years >= 10:
                score += 10.0
                reasons.append("Domain age is above 10 years")
            elif domain_age_years >= 5:
                score += 5.0
                reasons.append("Domain age is above 5 years")
            elif domain_age_years < 1:
                score -= 8.0
                reasons.append("Domain is younger than 1 year")
        else:
            reasons.append("WHOIS age could not be determined")

        if len(normalized_domain.split(".")) > 3:
            score -= 5.0
            reasons.append("Excessive subdomain depth can reduce credibility")

        score = max(0.0, min(100.0, score))
        return SourceReputation(
            url=url,
            domain=normalized_domain,
            https=https,
            domain_age_years=domain_age_years,
            score=round(score, 2),
            publisher=publisher,
            reasons=reasons,
            blacklisted=blacklisted,
        )

    def _domain_age_years(self, domain: str) -> float | None:
        if whois is None:
            return None
        try:
            record = whois.whois(domain)
            created = record.creation_date
            if isinstance(created, list):
                created = min(created)
            if not created:
                return None
            delta = datetime.now(timezone.utc) - created.replace(tzinfo=timezone.utc)
            return round(delta.days / 365.25, 2)
        except Exception:
            return None
