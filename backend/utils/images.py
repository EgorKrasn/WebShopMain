import io

from fastapi import HTTPException
from PIL import Image, ImageOps, UnidentifiedImageError

# Лимиты согласованы с фронтендом / Limits aligned with the frontend
MAX_IMAGE_UPLOAD_BYTES = 10 * 1024 * 1024  # 10 MB на входе до сжатия / raw input cap
MAX_IMAGE_DIMENSION = 1000                  # итоговый PNG не больше 1000×1000 px
ALLOWED_IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp", ".gif"}


def is_valid_image_bytes(header: bytes) -> bool:
    """
    Проверяет magic-bytes по первым 16 байтам файла.
    Validates magic bytes in the first 16 bytes of a file.
    """
    if header.startswith(b"\xff\xd8\xff"):            # JPEG
        return True
    if header.startswith(b"\x89PNG\r\n\x1a\n"):        # PNG
        return True
    if header.startswith(b"GIF87a") or header.startswith(b"GIF89a"):  # GIF
        return True
    if header.startswith(b"RIFF") and header[8:12] == b"WEBP":        # WEBP
        return True
    return False


def process_image_to_optimized_png(raw_bytes: bytes) -> bytes:
    """
    Открывает изображение, транспонирует EXIF, ограничивает размер до MAX_IMAGE_DIMENSION
    и сохраняет в PNG с оптимизацией.
    Opens image, applies EXIF transpose, limits to MAX_IMAGE_DIMENSION, returns optimized PNG bytes.

    :raises HTTPException(400): если файл повреждён или не является изображением.
    """
    try:
        with Image.open(io.BytesIO(raw_bytes)) as img:
            img = ImageOps.exif_transpose(img)

            # Сохраняем прозрачность для PNG/WEBP/GIF, иначе переводим в RGB
            # Preserve alpha for PNG/WEBP/GIF, otherwise convert to RGB
            if img.mode in ("RGBA", "LA") or (img.mode == "P" and "transparency" in img.info):
                img = img.convert("RGBA")
            elif img.mode != "RGB":
                img = img.convert("RGB")

            if img.width > MAX_IMAGE_DIMENSION or img.height > MAX_IMAGE_DIMENSION:
                img.thumbnail((MAX_IMAGE_DIMENSION, MAX_IMAGE_DIMENSION), Image.Resampling.LANCZOS)

            out = io.BytesIO()
            img.save(out, format="PNG", optimize=True)
            return out.getvalue()
    except (UnidentifiedImageError, OSError):
        raise HTTPException(
            status_code=400,
            detail="Файл повреждён или не является корректным изображением",
        )