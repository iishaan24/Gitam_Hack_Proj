from __future__ import annotations

import json
from pathlib import Path

from sqlalchemy import select
from sqlalchemy.orm import Session

from backend.config import get_settings
from backend.models.trusted_article import TrustedArticle
from backend.vector.store import VectorDocument

settings = get_settings()


class TrustedArticleRepository:
    def list_all(self, db: Session) -> list[TrustedArticle]:
        return list(db.scalars(select(TrustedArticle).order_by(TrustedArticle.created_at.desc())).all())

    def count(self, db: Session) -> int:
        return int(db.query(TrustedArticle).count())

    def seed_from_json(self, db: Session, path: Path | None = None) -> int:
        seed_path = path or settings.trusted_corpus_path
        if not seed_path.exists():
            return 0
        existing = {(article.title.lower(), article.domain.lower()) for article in self.list_all(db)}
        raw = json.loads(seed_path.read_text(encoding="utf-8"))
        created = 0
        for item in raw:
            key = (item["title"].lower(), item["domain"].lower())
            if key in existing:
                continue
            article = TrustedArticle(
                title=item["title"],
                source=item["source"],
                domain=item["domain"],
                url=item["url"],
                content=item["content"],
                summary=item.get("summary"),
                trust_score=float(item.get("trust_score", 85.0)),
            )
            db.add(article)
            created += 1
        db.flush()
        return created

    def to_vector_documents(self, db: Session) -> list[VectorDocument]:
        articles = self.list_all(db)
        if not articles:
            return []
        return [
            VectorDocument(
                id=article.id,
                title=article.title,
                source=article.source,
                domain=article.domain,
                url=article.url,
                content=article.content,
                summary=article.summary,
                published_at=article.published_at.isoformat() if article.published_at else None,
                trust_score=article.trust_score,
                metadata={"source": article.source},
            )
            for article in articles
        ]
