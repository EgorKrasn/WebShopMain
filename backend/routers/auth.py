import re
import secrets
from datetime import datetime, timedelta

from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException, Request
from sqlalchemy.orm import Session

import email_service
import models
import schemas
import security
import telegram_service
from database import get_db
#from rate_limit import limiter
from services.auth_service import (
    build_auth_response,
    hash_password,
    verify_password,
)

router = APIRouter(prefix="/api/auth", tags=["auth"])


@router.post("/login")
#@limiter.limit("5/minute")
def login_user(request: Request, payload: schemas.LoginRequest, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.email == payload.email).first()
    if not user or not verify_password(payload.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Неверный email или пароль")
    return build_auth_response(user)


@router.post("/register")
#@limiter.limit("3/hour")
def register_user(
    request: Request,
    payload: schemas.RegisterRequest,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db),
):
    existing = db.query(models.User).filter(models.User.email == payload.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Пользователь с таким email уже зарегистрирован")

    is_wholesale_request = payload.role == "wholesale"
    clean_unp = re.sub(r"\D", "", payload.unp or "") if is_wholesale_request else None

    if is_wholesale_request:
        if len(clean_unp) != 9:
            raise HTTPException(status_code=400, detail="УНП должен состоять ровно из 9 цифр")
        if not payload.company_name or not payload.company_name.strip():
            raise HTTPException(status_code=400, detail="Укажите наименование организации или ИП")

    new_user = models.User(
        role="retail",
        wholesale_status="pending" if is_wholesale_request else None,
        email=payload.email,
        hashed_password=hash_password(payload.password),
        full_name=payload.full_name.strip(),
        phone=payload.phone,
        unp=clean_unp,
        company_name=payload.company_name.strip() if (is_wholesale_request and payload.company_name) else None,
        legal_address=payload.legal_address.strip() if (is_wholesale_request and payload.legal_address) else None,
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    if is_wholesale_request:
        background_tasks.add_task(
            telegram_service.send_wholesale_request_telegram,
            company_name=new_user.company_name or "",
            unp=new_user.unp or "",
            full_name=new_user.full_name,
            email=new_user.email,
            phone=new_user.phone or "—",
            legal_address=new_user.legal_address,
            source="Регистрация нового аккаунта",
        )

    return build_auth_response(new_user)


@router.patch("/role")
#@limiter.limit("10/minute")
def switch_user_role(
    request: Request,
    payload: schemas.SwitchRoleRequest,
    background_tasks: BackgroundTasks,
    current_user: models.User = Depends(security.get_current_user_required),
    db: Session = Depends(get_db),
):
    if payload.role == "wholesale":
        clean_unp = re.sub(r"\D", "", payload.unp or "")
        if len(clean_unp) != 9:
            raise HTTPException(status_code=400, detail="УНП должен состоять ровно из 9 цифр")
        if not payload.company_name or not payload.company_name.strip():
            raise HTTPException(status_code=400, detail="Укажите наименование организации или ИП")

        current_user.unp = clean_unp
        current_user.company_name = payload.company_name.strip()

        if current_user.wholesale_status == "approved":
            current_user.role = "wholesale"
        else:
            current_user.role = "retail"
            current_user.wholesale_status = "pending"
    else:
        current_user.role = "retail"

    db.commit()
    db.refresh(current_user)

    if payload.role == "wholesale" and current_user.wholesale_status == "pending":
        background_tasks.add_task(
            telegram_service.send_wholesale_request_telegram,
            company_name=current_user.company_name or "",
            unp=current_user.unp or "",
            full_name=current_user.full_name,
            email=current_user.email,
            phone=current_user.phone or "—",
            legal_address=current_user.legal_address,
            source="Запрос статуса юрлица из личного кабинета",
        )

    return build_auth_response(current_user)


@router.get("/me")
def get_current_user_profile(current_user: models.User = Depends(security.get_current_user_required)):
    return build_auth_response(current_user)


@router.post("/forgot-password")
#@limiter.limit("3/15minute")
def forgot_password(
    request: Request,
    payload: schemas.ForgotPasswordRequest,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db),
):
    clean_email = payload.email.strip().lower()
    user = db.query(models.User).filter(models.User.email == clean_email).first()

    # Всегда одинаковый ответ — нельзя перебором проверять наличие email / Uniform response to prevent user enumeration
    generic_msg = "Если аккаунт с таким email зарегистрирован, мы отправили на него 6-значный код восстановления."

    if not user:
        return {"ok": True, "message": generic_msg}

    # Инвалидируем старые неиспользованные коды / Invalidate older unused codes
    db.query(models.PasswordResetCode).filter(
        models.PasswordResetCode.email == clean_email,
        models.PasswordResetCode.used == False,  # noqa: E712
    ).update({"used": True})

    code = f"{secrets.randbelow(1000000):06d}"
    reset_entry = models.PasswordResetCode(
        email=clean_email,
        code=code,
        expires_at=datetime.now() + timedelta(minutes=15),
        used=False,
    )
    db.add(reset_entry)
    db.commit()

    background_tasks.add_task(
        email_service.send_password_reset_code_email,
        to_email=user.email,
        full_name=user.full_name,
        code=code,
    )
    return {"ok": True, "message": generic_msg}


@router.post("/reset-password")
#@limiter.limit("5/15minute")
def reset_password(
    request: Request,
    payload: schemas.ResetPasswordRequest,
    db: Session = Depends(get_db),
):
    clean_email = payload.email.strip().lower()
    now = datetime.now()

    reset_entry = (
        db.query(models.PasswordResetCode)
        .filter(
            models.PasswordResetCode.email == clean_email,
            models.PasswordResetCode.code == payload.code,
            models.PasswordResetCode.used == False,  # noqa: E712
            models.PasswordResetCode.expires_at >= now,
        )
        .order_by(models.PasswordResetCode.id.desc())
        .first()
    )
    if not reset_entry:
        raise HTTPException(status_code=400, detail="Неверный или просроченный код восстановления")

    user = db.query(models.User).filter(models.User.email == clean_email).first()
    if not user:
        raise HTTPException(status_code=404, detail="Пользователь не найден")

    user.hashed_password = hash_password(payload.new_password)
    reset_entry.used = True
    db.commit()

    return {"ok": True, "message": "Пароль успешно изменён! Теперь вы можете войти с новым паролем."}