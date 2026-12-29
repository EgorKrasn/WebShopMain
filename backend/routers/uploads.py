import logging
import os
import uuid

from fastapi import APIRouter, Depends, File, HTTPException, Request, UploadFile
from fastapi.responses import FileResponse

import models
import security
from services.watermark_service import get_watermarked_image_path
from utils.images import (
    ALLOWED_IMAGE_EXTENSIONS,
    MAX_IMAGE_UPLOAD_BYTES,
    is_valid_image_bytes,
    process_image_to_optimized_png,
)
logger = logging.getLogger(__name__)
router = APIRouter(prefix="/api/admin", tags=["admin:uploads"])

# Поднимаемся на 2 уровня вверх (из routers/ в backend/) и ищем папку uploads
UPLOAD_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "uploads")

public_uploads_router = APIRouter(tags=["uploads"])

WATERMARK_CACHE_DIR = os.path.join(UPLOAD_DIR, ".watermarked")

@router.post("/upload-image")
async def admin_upload_product_image(
    file: UploadFile = File(...),
    admin: models.User = Depends(security.get_current_admin_required),
):
    ext = os.path.splitext(file.filename or "")[1].lower()
    if ext not in ALLOWED_IMAGE_EXTENSIONS:
        raise HTTPException(status_code=400, detail="Допустимы только изображения (JPG, PNG, WEBP, GIF)")

    content = await file.read()
    if len(content) > MAX_IMAGE_UPLOAD_BYTES:
        raise HTTPException(
            status_code=400,
            detail="Размер исходного изображения не должен превышать 10 МБ",
        )

    if not is_valid_image_bytes(content[:16]):
        raise HTTPException(status_code=400, detail="Файл повреждён или не является настоящим изображением")

    optimized_png_bytes = process_image_to_optimized_png(content)

    filename = f"{uuid.uuid4().hex}.png"
    file_path = os.path.join(UPLOAD_DIR, filename)

    with open(file_path, "wb") as buffer:
        buffer.write(optimized_png_bytes)

    return {"url": f"/uploads/{filename}"}


@public_uploads_router.get("/uploads/{filename}", include_in_schema=False)
def serve_watermarked_upload(filename: str, request: Request):
    """
    Отдаёт фото с аккуратным знаком по центру при просмотре в <img> на сайте,
    и со множеством мелких водяных знаков при скачивании или прямом открытии.
    Serves centered watermark for on-site <img>, and dense small grid on download/direct open.
    """
    safe_name = os.path.basename(filename)
    if not safe_name or safe_name != filename or safe_name.startswith("."):
        raise HTTPException(status_code=400, detail="Некорректное имя файла")

    base_abs = os.path.abspath(UPLOAD_DIR)
    orig_abs = os.path.abspath(os.path.join(UPLOAD_DIR, safe_name))
    if not orig_abs.startswith(base_abs + os.sep) or not os.path.isfile(orig_abs):
        raise HTTPException(status_code=404, detail="Изображение не найдено")

    ext = os.path.splitext(safe_name)[1].lower()
    if ext not in ALLOWED_IMAGE_EXTENSIONS:
        raise HTTPException(status_code=403, detail="Недопустимый тип файла")

    fetch_dest = (request.headers.get("sec-fetch-dest") or "").lower()
    referer = (request.headers.get("referer") or "").lower()
    host = (request.headers.get("host") or "").lower()

    fetch_dest = (request.headers.get("sec-fetch-dest") or "").lower()

    # Тег <img> на странице всегда отправляет Sec-Fetch-Dest: image -> отдаём один знак по центру.
    # Открытие в новой вкладке ("document") или прямое скачивание ("empty" / без заголовка) -> сетка мелких знаков.
    wm_mode = "center" if fetch_dest == "image" else "grid"


    try:
        served_path = get_watermarked_image_path(orig_abs, WATERMARK_CACHE_DIR, mode=wm_mode)
    except Exception:
        logger.exception("Ошибка наложения водяного знака на %s", safe_name)
        served_path = orig_abs

    return FileResponse(
        served_path,
        headers={
            "Cache-Control": "no-store" if wm_mode == "grid" else "public, max-age=3600",
            "Vary": "Sec-Fetch-Dest, Referer",
        },
    )