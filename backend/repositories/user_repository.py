from __future__ import annotations

from datetime import UTC, datetime
from hashlib import sha256
from typing import Iterable

from sqlalchemy import select
from sqlalchemy.orm import Session

from backend.auth.security import hash_password
from backend.models.user import PasswordResetToken, RefreshToken, User


class UserRepository:
    def get_by_email(self, db: Session, email: str) -> User | None:
        return db.scalars(select(User).where(User.email == email.lower())).first()

    def get_by_id(self, db: Session, user_id: str) -> User | None:
        return db.scalars(select(User).where(User.id == user_id)).first()

    def create(self, db: Session, email: str, password: str, full_name: str | None = None, is_admin: bool = False) -> User:
        user = User(email=email.lower(), password_hash=hash_password(password), full_name=full_name, is_admin=is_admin)
        db.add(user)
        db.flush()
        db.refresh(user)
        return user

    def verify_credentials(self, user: User | None, password: str) -> bool:
        from backend.auth.security import verify_password

        return bool(user and verify_password(password, user.password_hash) and user.is_active)

    def store_refresh_token(self, db: Session, user_id: str, token: str, jti: str, expires_at: datetime) -> RefreshToken:
        refresh = RefreshToken(user_id=user_id, jti=jti, token_hash=self._hash(token), expires_at=expires_at)
        db.add(refresh)
        db.flush()
        db.refresh(refresh)
        return refresh

    def get_refresh_token_by_jti(self, db: Session, jti: str) -> RefreshToken | None:
        return db.scalars(select(RefreshToken).where(RefreshToken.jti == jti)).first()

    def revoke_refresh_token(self, db: Session, token: RefreshToken) -> RefreshToken:
        token.revoked_at = datetime.now(UTC)
        db.add(token)
        db.flush()
        db.refresh(token)
        return token

    def store_password_reset_token(self, db: Session, user_id: str, token_hash: str, expires_at: datetime) -> PasswordResetToken:
        reset_token = PasswordResetToken(user_id=user_id, token_hash=token_hash, expires_at=expires_at)
        db.add(reset_token)
        db.flush()
        db.refresh(reset_token)
        return reset_token

    def get_password_reset_token(self, db: Session, token: str) -> PasswordResetToken | None:
        return db.scalars(select(PasswordResetToken).where(PasswordResetToken.token_hash == self._hash(token))).first()

    def consume_password_reset_token(self, db: Session, token: PasswordResetToken) -> PasswordResetToken:
        token.used_at = datetime.now(UTC)
        db.add(token)
        db.flush()
        db.refresh(token)
        return token

    def _hash(self, token: str) -> str:
        return sha256(token.encode("utf-8")).hexdigest()
