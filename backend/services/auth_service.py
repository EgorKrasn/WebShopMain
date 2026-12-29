from passlib.context import CryptContext

import models
import security

# Единый контекст хеширования паролей (bcrypt) / Single bcrypt context for passwords
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


def hash_password(plain: str) -> str:
    """Возвращает bcrypt-хеш пароля / Returns bcrypt hash of a password."""
    return pwd_context.hash(plain)


def verify_password(plain: str, hashed: str) -> bool:
    """Проверяет пароль по хешу / Verifies a password against a hash."""
    return pwd_context.verify(plain, hashed)


def build_auth_response(user: models.User) -> dict:
    """
    Собирает единый ответ авторизации (токен + профиль).
    Единая точка правды для /api/auth/login, /register, /role, /me.
    Builds unified auth response (token + user profile).
    Single source of truth for login/register/role/me endpoints.
    """
    token = security.create_access_token(user_id=user.id, role=user.role)
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "id": user.id,
            "role": user.role,
            "wholesaleStatus": user.wholesale_status,
            "email": user.email,
            "name": user.company_name if user.role == "wholesale" else user.full_name,
            "companyName": user.company_name,
            "contactName": user.full_name,
            "unp": user.unp,
        },
    }