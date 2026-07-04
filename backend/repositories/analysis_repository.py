from __future__ import annotations

from typing import Any
from uuid import UUID

from sqlalchemy import case, func, select
from sqlalchemy.orm import Session

from backend.models.analysis import AnalysisRecord


class AnalysisRepository:
    def create(self, db: Session, record: AnalysisRecord) -> AnalysisRecord:
        db.add(record)
        db.flush()
        db.refresh(record)
        return record

    def get_by_id(self, db: Session, analysis_id: str | UUID) -> AnalysisRecord | None:
        statement = select(AnalysisRecord).where(AnalysisRecord.id == str(analysis_id))
        return db.scalars(statement).first()

    def list_recent(self, db: Session, limit: int = 50, offset: int = 0) -> list[AnalysisRecord]:
        statement = select(AnalysisRecord).order_by(AnalysisRecord.created_at.desc()).offset(offset).limit(limit)
        return list(db.scalars(statement).all())

    def dashboard_metrics(self, db: Session) -> dict[str, Any]:
        statement = select(
            func.count(AnalysisRecord.id),
            func.coalesce(func.sum(case((AnalysisRecord.label == "Fake", 1), else_=0)), 0),
            func.coalesce(func.sum(case((AnalysisRecord.label == "Real", 1), else_=0)), 0),
            func.coalesce(func.sum(case((AnalysisRecord.label == "Misleading", 1), else_=0)), 0),
            func.coalesce(func.avg(AnalysisRecord.credibility_score), 0.0),
            func.coalesce(func.avg(AnalysisRecord.confidence_score), 0.0),
        )
        total, fake_count, real_count, misleading_count, avg_credibility, avg_confidence = db.execute(statement).one()
        return {
            "total_analyses": int(total or 0),
            "fake_count": int(fake_count or 0),
            "real_count": int(real_count or 0),
            "misleading_count": int(misleading_count or 0),
            "average_credibility_score": float(avg_credibility or 0.0),
            "average_confidence_score": float(avg_confidence or 0.0),
        }
