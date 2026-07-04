from __future__ import annotations

from sqlalchemy.orm import Session

from backend.fact_checker.evidence import EvidenceMatch
from backend.models.evidence import EvidenceRecord


class EvidenceRepository:
    def create_many(self, db: Session, analysis_id: str, evidence: list[EvidenceMatch]) -> list[EvidenceRecord]:
        records: list[EvidenceRecord] = []
        for match in evidence:
            record = EvidenceRecord(
                analysis_id=analysis_id,
                claim_text=match.claim_text,
                source_title=match.source_title,
                source_url=match.source_url,
                source_domain=match.source_domain,
                snippet=match.snippet,
                similarity_score=match.similarity_score,
                trust_score=match.trust_score,
                verified=match.verified,
            )
            db.add(record)
            records.append(record)
        db.flush()
        for record in records:
            db.refresh(record)
        return records

    def list_by_analysis_id(self, db: Session, analysis_id: str) -> list[EvidenceRecord]:
        return list(db.query(EvidenceRecord).filter(EvidenceRecord.analysis_id == analysis_id).all())
