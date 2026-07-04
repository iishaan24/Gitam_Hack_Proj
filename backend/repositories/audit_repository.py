from __future__ import annotations

from sqlalchemy.orm import Session

from backend.models.audit import AuditLog


class AuditRepository:
    def log(self, db: Session, *, actor_id: str | None, action: str, endpoint: str, method: str, status_code: int, request_hash: str | None = None, details: str | None = None) -> AuditLog:
        record = AuditLog(
            actor_id=actor_id,
            action=action,
            endpoint=endpoint,
            method=method,
            status_code=status_code,
            request_hash=request_hash,
            details=details,
        )
        db.add(record)
        db.flush()
        db.refresh(record)
        return record
