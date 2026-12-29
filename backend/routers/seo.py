import os
from datetime import datetime
from urllib.parse import quote
from xml.sax.saxutils import escape

from fastapi import APIRouter, Depends, Response
from sqlalchemy.orm import Session

import models
from database import get_db

router = APIRouter(tags=["seo"])


def _get_site_url() -> str:
    """
    Базовый публичный URL сайта из переменной окружения SITE_URL.
    Base public site URL from SITE_URL env variable.
    """
    return os.getenv("SITE_URL", "https://sandrintime.by").rstrip("/")


@router.get("/robots.txt", include_in_schema=False)
@router.get("/api/robots.txt", include_in_schema=False)
def get_robots_txt():
    """
    Отдаёт robots.txt для поисковых систем (Яндекс, Google).
    Serves robots.txt for search engines, blocking /admin and /api routes.
    """
    base_url = _get_site_url()
    lines = [
        "User-agent: *",
        "Allow: /",
        "Disallow: /admin",
        "Disallow: /admin/",
        "Disallow: /api/",
        "",
        f"Sitemap: {base_url}/sitemap.xml",
    ]
    return Response(content="\n".join(lines), media_type="text/plain; charset=utf-8")


@router.get("/sitemap.xml", include_in_schema=False)
@router.get("/api/sitemap.xml", include_in_schema=False)
def get_sitemap_xml(db: Session = Depends(get_db)):
    """
    Динамическая генерация sitemap.xml по статическим страницам и активным товарам.
    Dynamically generates sitemap.xml for static pages and visible products.
    """
    base_url = _get_site_url()
    today_iso = datetime.now().strftime("%Y-%m-%d")

    static_pages = [
        {"path": "/", "changefreq": "daily", "priority": "1.0"},
        {"path": "/catalog", "changefreq": "daily", "priority": "0.9"},
        {"path": "/about", "changefreq": "monthly", "priority": "0.6"},
        {"path": "/cooperation", "changefreq": "monthly", "priority": "0.7"},
        {"path": "/privacy", "changefreq": "yearly", "priority": "0.4"},
    ]

    xml_items = []
    for page in static_pages:
        loc = escape(f"{base_url}{page['path']}")
        xml_items.append(
            "  <url>\n"
            f"    <loc>{loc}</loc>\n"
            f"    <changefreq>{page['changefreq']}</changefreq>\n"
            f"    <priority>{page['priority']}</priority>\n"
            "  </url>"
        )

    # Выбираем только видимые товары (is_hidden == False)
    # Query only visible products (is_hidden == False)
    visible_products = (
        db.query(models.Product.sku)
        .filter(models.Product.is_hidden.is_(False))
        .order_by(models.Product.id.desc())
        .all()
    )

    for (sku,) in visible_products:
        if not sku:
            continue
        encoded_sku = quote(str(sku).strip(), safe="")
        loc = escape(f"{base_url}/product/{encoded_sku}")
        xml_items.append(
            "  <url>\n"
            f"    <loc>{loc}</loc>\n"
            f"    <lastmod>{today_iso}</lastmod>\n"
            f"    <changefreq>weekly</changefreq>\n"
            f"    <priority>0.8</priority>\n"
            "  </url>"
        )

    xml_content = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.' + 'org/schemas/sitemap/0.9">\n'
        + "\n".join(xml_items)
        + "\n</urlset>"
    )
    return Response(content=xml_content, media_type="application/xml; charset=utf-8")
