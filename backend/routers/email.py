import re

from fastapi import APIRouter, BackgroundTasks, Depends, File, HTTPException, Request, UploadFile

import email_service
import models
import security
#from rate_limit import limiter
from utils.excel import MAX_EXCEL_EMAIL_BYTES, XLSX_ZIP_SIGNATURE

router = APIRouter(prefix="/api/email", tags=["email"])


@router.post("/send-excel")
#@limiter.limit("5/10minute")
async def send_excel_to_user_email(
    request: Request,
    background_tasks: BackgroundTasks,
    file: UploadFile = File(...),
    doc_type: str = "pricelist",  # 'pricelist' | 'smeta'
    current_user: models.User = Depends(security.get_current_user_required),
):
    if not current_user.email:
        raise HTTPException(status_code=400, detail="В вашем профиле не указан Email")

    raw_name = (file.filename or "SandrinTime.xlsx").strip()
    if not raw_name.lower().endswith(".xlsx"):
        raise HTTPException(status_code=400, detail="Допускается отправка только файлов в формате .xlsx")

    safe_filename = re.sub(r"[^A-Za-zА-Яа-яЁё0-9._-]", "_", raw_name)
    if not safe_filename.lower().endswith(".xlsx"):
        safe_filename += ".xlsx"

    content = await file.read()
    if not content:
        raise HTTPException(status_code=400, detail="Файл пустой")
    if len(content) > MAX_EXCEL_EMAIL_BYTES:
        raise HTTPException(status_code=400, detail="Размер файла превышает 10 МБ")

    if not content.startswith(XLSX_ZIP_SIGNATURE):
        raise HTTPException(
            status_code=400,
            detail="Файл повреждён или не является корректным документом Excel (.xlsx)",
        )

    is_smeta = doc_type == "smeta"
    doc_title = "Предварительная смета заказа" if is_smeta else "Актуальный оптовый прайс-лист"
    subject = f"{doc_title} — ООО «Сандринтайм»"
    recipient_label = current_user.company_name or current_user.full_name or "Уважаемый партнёр"

    html_body = f"""
    <div style="font-family: Arial, sans-serif; color: #0f172a; line-height: 1.5;">
      <h2 style="margin: 0 0 12px;">{doc_title}</h2>
      <p>Здравствуйте, <strong>{recipient_label}</strong>!</p>
      <p>Во вложении к этому письму находится запрошенный вами документ в формате Excel (<code>{safe_filename}</code>).</p>
      <p style="color: #475569; font-size: 13px; margin-top: 20px;">
        С уважением, команда <strong>ООО «Сандринтайм»</strong><br>
        Тел.: +375 (29) 651-19-83
      </p>
    </div>
    """

    text_body = (
        f"{doc_title}\n\n"
        f"Здравствуйте, {recipient_label}!\n"
        f"Во вложении находится запрошенный документ ({safe_filename}).\n\n"
        f"С уважением, ООО «Сандринтайм» (+375 29 651-19-83)"
    )

    background_tasks.add_task(
        email_service.send_email,
        to_email=current_user.email,
        subject=subject,
        html_body=html_body,
        text_body=text_body,
        attachment_bytes=content,
        attachment_filename=safe_filename,
    )

    return {"ok": True, "email": current_user.email}