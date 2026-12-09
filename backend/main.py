import os

from dotenv import load_dotenv
from fastapi import FastAPI, Depends, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from slowapi import _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded
from sqlalchemy import text
from sqlalchemy.orm import Session

import models
import security
from database import engine, get_db, SessionLocal
from rate_limit import limiter
from routers import auth as auth_router
from routers import email as email_router
from routers import orders as orders_router
from routers import products as products_router
from routers import uploads as uploads_router
from routers.admin import backup as admin_backup_router
from routers.admin import categories as admin_categories_router
from routers.admin import orders as admin_orders_router
from routers.admin import products as admin_products_router
from routers.admin import tests as admin_tests_router
from routers.admin import wholesale as admin_wholesale_router
from routers import seo as seo_router
from routers import documents as documents_router
from services.auth_service import hash_password

load_dotenv()

ENV = os.getenv("ENV", "development")
is_prod = ENV == "production"

models.Base.metadata.create_all(bind=engine)

def ensure_product_promo_columns():
    with engine.begin() as conn:
        cols = [row[1] for row in conn.execute(text("PRAGMA table_info(products)")).fetchall()]
        if "old_retail_price" not in cols:
            conn.execute(text("ALTER TABLE products ADD COLUMN old_retail_price FLOAT"))
        if "old_wholesale_price" not in cols:
            conn.execute(text("ALTER TABLE products ADD COLUMN old_wholesale_price FLOAT"))
        if "promo_label" not in cols:
            conn.execute(text("ALTER TABLE products ADD COLUMN promo_label VARCHAR"))
        if "is_hidden" not in cols:
            conn.execute(text("ALTER TABLE products ADD COLUMN is_hidden BOOLEAN DEFAULT 0 NOT NULL"))


ensure_product_promo_columns()


app = FastAPI(
    title="API Интернет-магазина ООО «Сандринтайм»",
    docs_url=None if is_prod else "/docs",
    redoc_url=None if is_prod else "/redoc",
    openapi_url=None if is_prod else "/openapi.json",
)
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

UPLOAD_DIR = os.path.join(os.path.dirname(__file__), "uploads")
os.makedirs(UPLOAD_DIR, exist_ok=True)

# Настройка CORS
raw_origins = os.getenv("ALLOWED_ORIGINS", "")
allowed_origins = [origin.strip() for origin in raw_origins.split(",") if origin.strip()]

# Гарантированно разрешаем локальную разработку
local_origins = ["http://localhost:5173", "http://127.0.0.1:5173"]
for loc in local_origins:
    if loc not in allowed_origins:
        allowed_origins.append(loc)

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["*"],
)


# Middleware защитных HTTP-заголовков
@app.middleware("http")
async def add_security_headers(request: Request, call_next):
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["X-XSS-Protection"] = "1; mode=block"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    return response


def seed_admin_user():
    db = SessionLocal()
    try:
        admin_email = os.getenv("ADMIN_EMAIL", "admin@sandrintime.by")
        admin_password = os.getenv("ADMIN_PASSWORD")
        if not admin_password:
            return
        existing_admin = db.query(models.User).filter(models.User.email == admin_email).first()
        if not existing_admin:
            admin = models.User(
                role="admin",
                wholesale_status="approved",
                email=admin_email,
                hashed_password=hash_password(admin_password),
                full_name="Администратор Сандринтайм",
                phone="+375 (29) 651-19-83",
            )
            db.add(admin)
            db.commit()
    finally:
        db.close()


seed_admin_user()

# ==========================================
# Подключение модульных API-роутеров
# Register modular API routers
# ==========================================
app.include_router(documents_router.router)
app.include_router(auth_router.router)
app.include_router(products_router.router)
app.include_router(orders_router.router)
app.include_router(admin_wholesale_router.router)
app.include_router(admin_orders_router.router)
app.include_router(admin_products_router.router)
app.include_router(admin_categories_router.router)
app.include_router(admin_backup_router.router)
app.include_router(admin_tests_router.router)
app.include_router(uploads_router.router)
app.include_router(uploads_router.public_uploads_router)
app.include_router(email_router.router)
app.include_router(seo_router.router)
