from __future__ import annotations

import logging

from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from backend.database.base import Base
from backend.database.session import engine, session_scope
from backend.repositories.trusted_article_repository import TrustedArticleRepository

logger = logging.getLogger(__name__)


def initialize_database() -> None:
    try:
        Base.metadata.create_all(bind=engine)
        with session_scope() as db:
            seed_trusted_articles(db)
    except SQLAlchemyError as exc:
        logger.warning("database initialization skipped", extra={"reason": str(exc)})


def seed_trusted_articles(db: Session) -> None:
    repository = TrustedArticleRepository()
    if repository.count(db) == 0:
        repository.seed_from_json(db)
