from fastapi import APIRouter, Depends, HTTPException

import email_service
import models
import security
import telegram_service

router = APIRouter(prefix="/api/admin", tags=["admin:tests"])


@router.post("/email/test")
def admin_test_email(admin: models.User = Depends(security.get_current_admin_required)):
    email_service.send_email(
        to_email=admin.email,
        subject="Тест почтового сервиса — СандринТайм",
        html_body=(
            "<p>Почтовый сервис интернет-магазина "
            "<strong>«СандринТайм»</strong> работает корректно!</p>"
        ),
        text_body="Почтовый сервис интернет-магазина «СандринТайм» работает корректно!",
    )
    return {"ok": True}


@router.post("/telegram/test")
def admin_test_telegram(admin: models.User = Depends(security.get_current_admin_required)):
    ok, detail = telegram_service.send_telegram_message(
        "✅ <b>Тест уведомлений «СандринТайм»</b>\n\n"
        "Telegram-бот успешно подключён! Сюда будут мгновенно приходить "
        "новые заказы и заявки юрлиц по УНП."
    )
    if not ok:
        raise HTTPException(status_code=400, detail=f"Ошибка Telegram API: {detail}")
    return {"ok": True, "message": detail}