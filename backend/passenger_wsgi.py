import os
import sys

# Добавляем директорию backend в sys.path для корректных импортов
# Add backend directory to sys.path for reliable imports
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
if BASE_DIR not in sys.path:
    sys.path.insert(0, BASE_DIR)

from a2wsgi import ASGIMiddleware
from main import app

asgi_app = ASGIMiddleware(app)

def application(environ, start_response):
    """
    Обёртка WSGI для Phusion Passenger: восстанавливает префикс /api,
    если веб-сервер cPanel обрезал его при проксировании на /api.
    WSGI wrapper for Phusion Passenger: restores /api prefix
    if cPanel web server stripped it when mounting at /api.
    """
    path = environ.get("PATH_INFO", "")
    if not path.startswith("/api") and path not in ("/robots.txt", "/sitemap.xml") and not path.startswith("/uploads"):
        environ["PATH_INFO"] = "/api" + (path if path.startswith("/") else f"/{path}")
    return asgi_app(environ, start_response)
