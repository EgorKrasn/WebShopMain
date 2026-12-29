import json
import re

from fastapi import APIRouter, BackgroundTasks, Depends, File, Form, HTTPException, Request, UploadFile
from sqlalchemy.orm import Session

import models
import schemas
import security
from database import get_db
from rate_limit import limiter
from services.newsletter_service import send_bulk_wholesale_emails
from utils.excel import MAX_EXCEL_EMAIL_BYTES, XLSX_ZIP_SIGNATURE

router = APIRouter(prefix="/api/admin", tags=["admin:wholesale"])


@router.get("/wholesale-requests")
def admin_get_wholesale_requests(
    admin: models.User = Depends(security.get_current_admin_required),
    db: Session = Depends(get_db),
):
    users = (
        db.query(models.User)
        .filter(models.User.wholesale_status.isnot(None), models.User.role != "admin")
        .order_by(models.User.id.desc())
        .all()
    )
    return [
        {
            "id": u.id,
            "email": u.email,
            "fullName": u.full_name,
            "phone": u.phone,
            "unp": u.unp,
            "companyName": u.company_name,
            "legalAddress": u.legal_address,
            "role": u.role,
            "wholesaleStatus": u.wholesale_status,
        }
        for u in users
    ]


@router.patch("/users/{user_id}/wholesale-status")
def admin_review_wholesale(
    user_id: int,
    payload: schemas.WholesaleDecisionSchema,
    admin: models.User = Depends(security.get_current_admin_required),
    db: Session = Depends(get_db),
):
    user = db.query(models.User).filter(models.User.id == user_id).first()
    if not user or user.role == "admin":
        raise HTTPException(status_code=404, detail="Пользователь не найден")

    if payload.decision == "approved":
        user.wholesale_status = "approved"
        user.role = "wholesale"
    elif payload.decision == "rejected":
        user.wholesale_status = "rejected"
        user.role = "retail"
    else:
        # Валидация уже в схеме — на всякий случай / Schema already validates, safeguard
        raise HTTPException(status_code=400, detail="Неверное решение")

    db.commit()
    return {"ok": True, "userId": user.id, "wholesaleStatus": user.wholesale_status}


@router.post("/wholesale/newsletter")
@limiter.limit("10/hour")
async def admin_send_wholesale_newsletter(
    request: Request,
    background_tasks: BackgroundTasks,
    subject: str = Form(...),
    message: str = Form(...),
    user_ids_json: str = Form("[]"),
    file: UploadFile | None = File(None),
    admin: models.User = Depends(security.get_current_admin_required),
    db: Session = Depends(get_db),
):
    clean_subject = subject.strip()
    clean_message = message.strip()
    if not clean_subject:
        raise HTTPException(status_code=400, detail="Укажите тему письма")
    if not clean_message:
        raise HTTPException(status_code=400, detail="Введите текст сообщения для рассылки")

    # Безопасный парсинг списка ID / Safe parse of user IDs
    try:
        target_ids = json.loads(user_ids_json)
        if not isinstance(target_ids, list):
            target_ids = []
    except Exception:
        target_ids = []

    query = db.query(models.User).filter(
        models.User.wholesale_status == "approved",
        models.User.role != "admin",
    )
    if target_ids:
        query = query.filter(models.User.id.in_(target_ids))

    users = query.all()
    recipients = [
        {
            "email": u.email,
            "companyName": u.company_name,
            "fullName": u.full_name,
        }
        for u in users
        if u.email
    ]
    if not recipients:
        raise HTTPException(status_code=400, detail="Не выбрано ни одного одобренного юрлица с Email")

    # Вложение — строго .xlsx/.xls, размер и сигнатура проверяются / Attachment validation
    attachment_bytes = None
    attachment_filename = None
    if file is not None and file.filename:
        raw_name = file.filename.strip()
        lower_name = raw_name.lower()
        if not (lower_name.endswith(".xlsx") or lower_name.endswith(".xls")):
            raise HTTPException(status_code=400, detail="Вложение должно быть в формате .xlsx или .xls")
        content = await file.read()
        if len(content) > MAX_EXCEL_EMAIL_BYTES:
            raise HTTPException(status_code=400, detail="Размер файла превышает 10 МБ")
        if lower_name.endswith(".xlsx") and not content.startswith(XLSX_ZIP_SIGNATURE):
            raise HTTPException(status_code=400, detail="Некорректный файл Excel (.xlsx)")
        attachment_bytes = content
        attachment_filename = re.sub(r"[^A-Za-zА-Яа-яЁё0-9._-]", "_", raw_name)

    background_tasks.add_task(
        send_bulk_wholesale_emails,
        recipients=recipients,
        subject=clean_subject,
        message_text=clean_message,
        attachment_bytes=attachment_bytes,
        attachment_filename=attachment_filename,
    )

    return {"ok": True, "sentCount": len(recipients)}