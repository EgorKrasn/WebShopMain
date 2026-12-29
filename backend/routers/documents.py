import logging
from fastapi import APIRouter, Depends, File, HTTPException, Request, UploadFile
from sqlalchemy.orm import Session

import models
import schemas
import security
from database import get_db
#from rate_limit import limiter
from services.document_service import get_document_by_slug, upsert_document
from utils.docx_parser import DocxParseError, MAX_DOCX_UPLOAD_BYTES, parse_docx_to_safe_html

logger = logging.getLogger(__name__)

# Разрешённый белый список slug-идентификаторов документов
# Allowed whitelist of document slugs
ALLOWED_DOCUMENT_SLUGS = {"privacy"}

router = APIRouter(tags=["Documents"])


def _validate_slug(slug: str) -> str:
    if slug not in ALLOWED_DOCUMENT_SLUGS:
        raise HTTPException(status_code=404, detail="Документ не найден")
    return slug


@router.get("/api/documents/{slug}")
def read_public_document(slug: str, db: Session = Depends(get_db)):
    """
    Публичный эндпоинт для чтения юридического документа (например, Политики конфиденциальности).
    Public endpoint to read a legal document (e.g., Privacy Policy).
    """
    _validate_slug(slug)
    try:
        return get_document_by_slug(db, slug)
    except Exception:
        logger.exception("Ошибка при чтении документа slug=%s", slug)
        raise HTTPException(status_code=500, detail="Не удалось загрузить документ")


@router.put("/api/admin/documents/{slug}")
def update_admin_document(
    slug: str,
    payload: schemas.SiteDocumentUpdateSchema,
    db: Session = Depends(get_db),
    _admin: models.User = Depends(security.get_current_admin_required),
):
    """
    Сохранение отредактированного заголовка и HTML-текста документа из админ-панели.
    Saves edited document title and HTML content from admin panel.
    """
    _validate_slug(slug)
    try:
        return upsert_document(db, slug, payload.title, payload.contentHtml)
    except Exception:
        logger.exception("Ошибка при сохранении документа slug=%s", slug)
        raise HTTPException(status_code=500, detail="Не удалось сохранить документ")


@router.post("/api/admin/documents/{slug}/upload-docx")
#@limiter.limit("20/minute")
async def upload_document_docx(
    request: Request,
    slug: str,
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    _admin: models.User = Depends(security.get_current_admin_required),
):
    """
    Загрузка файла .docx, безопасный парсинг в HTML и сохранение в БД.
    Uploads a .docx file, safely parses it into HTML, and saves it to DB.
    """
    _validate_slug(slug)

    filename = (file.filename or "").lower()
    if not filename.endswith(".docx"):
        raise HTTPException(status_code=400, detail="Загрузите файл в формате .docx")

    try:
        raw_bytes = await file.read(MAX_DOCX_UPLOAD_BYTES + 1)
        if len(raw_bytes) > MAX_DOCX_UPLOAD_BYTES:
            raise HTTPException(status_code=400, detail="Размер .docx файла не должен превышать 5 МБ")

        extracted_title, safe_html = parse_docx_to_safe_html(raw_bytes)
        return upsert_document(db, slug, extracted_title, safe_html)
    except DocxParseError as exc:
        raise HTTPException(status_code=400, detail=str(exc))
    except HTTPException:
        raise
    except Exception:
        logger.exception("Непредвиденная ошибка парсинга .docx для slug=%s", slug)
        raise HTTPException(status_code=500, detail="Ошибка обработки файла .docx")