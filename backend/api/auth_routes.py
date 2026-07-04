from __future__ import annotations

from datetime import UTC, datetime, timedelta
import hashlib
import smtplib
from email.message import EmailMessage

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from sqlalchemy.orm import Session

from backend.api.deps import get_db
from backend.api.schemas import AuthTokenResponse, LoginRequest, PasswordResetConfirmRequest, PasswordResetRequest, RegisterRequest, UserOut
from backend.auth.security import create_access_token, create_password_reset_token, create_refresh_token, decode_token
from backend.config import get_settings
from backend.database.session import session_scope
from backend.models.user import PasswordResetToken, RefreshToken, User
from backend.repositories.user_repository import UserRepository

settings = get_settings()
router = APIRouter(prefix="/auth", tags=["auth"])
repository = UserRepository()


class MessageResponse(BaseModel):
    message: str
    reset_token: str | None = None


@router.post("/register", response_model=UserOut)
def register(request: RegisterRequest, db: Session = Depends(get_db)):
    if repository.get_by_email(db, request.email):
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Email is already registered")
    user = repository.create(db, request.email, request.password, request.full_name)
    db.commit()
    return user


@router.post("/login", response_model=AuthTokenResponse)
def login(request: LoginRequest, db: Session = Depends(get_db)):
    user = repository.get_by_email(db, request.email)
    if not repository.verify_credentials(user, request.password):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid email or password")
    access_token, expires_in = create_access_token(user.id, {"email": user.email})
    refresh_token, jti, expires_at = create_refresh_token(user.id)
    repository.store_refresh_token(db, user.id, refresh_token, jti, expires_at)
    db.commit()
    return AuthTokenResponse(access_token=access_token, refresh_token=refresh_token, expires_in=expires_in)


@router.post("/refresh", response_model=AuthTokenResponse)
def refresh_token(payload: dict[str, str], db: Session = Depends(get_db)):
    refresh_token = payload.get("refresh_token")
    if not refresh_token:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="refresh_token is required")
    try:
        decoded = decode_token(refresh_token)
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid refresh token") from exc
    if decoded.get("type") != "refresh":
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token type")
    jti = decoded.get("jti")
    token_record = repository.get_refresh_token_by_jti(db, jti)
    if token_record is None or token_record.revoked_at is not None:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Refresh token revoked or missing")
    if token_record.token_hash != repository._hash(refresh_token):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Refresh token mismatch")
    user = repository.get_by_id(db, token_record.user_id)
    if user is None:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="User not found")
    repository.revoke_refresh_token(db, token_record)
    new_access_token, expires_in = create_access_token(user.id, {"email": user.email})
    new_refresh_token, new_jti, new_expires_at = create_refresh_token(user.id)
    repository.store_refresh_token(db, user.id, new_refresh_token, new_jti, new_expires_at)
    db.commit()
    return AuthTokenResponse(access_token=new_access_token, refresh_token=new_refresh_token, expires_in=expires_in)


@router.post("/password-reset/request", response_model=MessageResponse)
def request_password_reset(request: PasswordResetRequest, db: Session = Depends(get_db)):
    user = repository.get_by_email(db, request.email)
    if user is None:
        return MessageResponse(message="If the account exists, a password reset message has been prepared.")
    token, token_hash, expires_at = create_password_reset_token(user.id)
    repository.store_password_reset_token(db, user.id, token_hash, expires_at)
    db.commit()
    _send_reset_email(user.email, token)
    if settings.environment != "production":
        return MessageResponse(message="Password reset token generated.", reset_token=token)
    return MessageResponse(message="If the account exists, a password reset message has been prepared.")


@router.post("/password-reset/confirm", response_model=MessageResponse)
def confirm_password_reset(request: PasswordResetConfirmRequest, db: Session = Depends(get_db)):
    token_record = repository.get_password_reset_token(db, request.token)
    if token_record is None or token_record.used_at is not None or token_record.expires_at < datetime.now(UTC):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid or expired reset token")
    user = repository.get_by_id(db, token_record.user_id)
    if user is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    user.password_hash = hashlib.sha256(request.new_password.encode("utf-8")).hexdigest()
    from backend.auth.security import hash_password

    user.password_hash = hash_password(request.new_password)
    repository.consume_password_reset_token(db, token_record)
    db.commit()
    return MessageResponse(message="Password updated successfully.")


def _send_reset_email(email: str, token: str) -> None:
    if not settings.smtp_host or not settings.smtp_from_email:
        return
    message = EmailMessage()
    message["Subject"] = "Password reset token"
    message["From"] = settings.smtp_from_email
    message["To"] = email
    message.set_content(f"Use this token to reset your password: {token}")
    try:
        with smtplib.SMTP(settings.smtp_host, settings.smtp_port, timeout=10) as smtp:
            smtp.starttls()
            if settings.smtp_user and settings.smtp_password:
                smtp.login(settings.smtp_user, settings.smtp_password)
            smtp.send_message(message)
    except Exception:
        return
