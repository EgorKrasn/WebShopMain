import os
import uuid

from fastapi import APIRouter, Depends, File, HTTPException, UploadFile

import models
import security
from utils.images import (
    ALLOWED_IMAGE_EXTENSIONS,
    MAX_IMAGE_UPLOAD_BYTES,
    is_valid_image_bytes,
    process_image_to_optimized_png,
)

router = APIRouter(prefix="/api/admin", tags=["admin:uploads"])

# Папка uploads (относительно main.py) / uploads dir (relative to main.py)
UPLOAD_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "uploads")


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