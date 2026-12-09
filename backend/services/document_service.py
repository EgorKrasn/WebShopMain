from datetime import datetime
from sqlalchemy.orm import Session
import models
from utils.docx_parser import sanitize_legal_html

DEFAULT_PRIVACY_TITLE = "Политика в отношении обработки персональных данных"


def get_document_by_slug(db: Session, slug: str) -> dict:
    """
    Возвращает документ по slug или пустую структуру, если он ещё не заполнен.
    Returns a document by slug or an empty structure if not yet populated.
    """
    doc = db.query(models.SiteDocument).filter(models.SiteDocument.slug == slug).first()
    if not doc:
        return {
            "slug": slug,
            "title": DEFAULT_PRIVACY_TITLE if slug == "privacy" else "",
            "contentHtml": "",
            "updatedAt": None,
        }
    return {
        "slug": doc.slug,
        "title": doc.title,
        "contentHtml": doc.content_html,
        "updatedAt": doc.updated_at.isoformat() if doc.updated_at else None,
    }


def upsert_document(db: Session, slug: str, title: str, raw_html: str) -> dict:
    """
    Создаёт или обновляет документ в БД с предварительной очисткой HTML.
    Creates or updates a document in DB with HTML sanitization.
    """
    safe_title = (title or DEFAULT_PRIVACY_TITLE).strip()[:255]
    safe_html = sanitize_legal_html(raw_html)

    doc = db.query(models.SiteDocument).filter(models.SiteDocument.slug == slug).first()
    if not doc:
        doc = models.SiteDocument(
            slug=slug,
            title=safe_title,
            content_html=safe_html,
            updated_at=datetime.now(),
        )
        db.add(doc)
    else:
        doc.title = safe_title
        doc.content_html = safe_html
        doc.updated_at = datetime.now()

    db.commit()
    db.refresh(doc)
    return {
        "slug": doc.slug,
        "title": doc.title,
        "contentHtml": doc.content_html,
        "updatedAt": doc.updated_at.isoformat() if doc.updated_at else None,
    }
