import os
import sys
import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

# Добавляем корневую папку backend в sys.path для корректного импорта модулей
# Add backend root directory to sys.path so top-level modules resolve cleanly
BACKEND_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
if BACKEND_DIR not in sys.path:
    sys.path.insert(0, BACKEND_DIR)

# Задаём тестовые переменные окружения до импорта приложения
# Set test env variables before importing the application
os.environ.setdefault("JWT_SECRET_KEY", "test-secret-key-for-pytest-sandrintime-12345")
os.environ.setdefault("ENV", "test")

import models
import security
from database import Base, get_db
from main import app
from rate_limit import limiter
from services.auth_service import hash_password

# Изолированная БД SQLite в памяти для тестов / In-memory SQLite DB for tests
SQLALCHEMY_TEST_URL = "sqlite://"
engine_test = create_engine(
    SQLALCHEMY_TEST_URL,
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine_test)


@pytest.fixture(autouse=True)
def reset_db_and_limiter():
    """Пересоздаёт таблицы перед каждым тестом / Recreate tables before each test."""
    Base.metadata.drop_all(bind=engine_test)
    Base.metadata.create_all(bind=engine_test)
    limiter.enabled = False
    yield
    limiter.enabled = True


@pytest.fixture()
def db_session():
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()


@pytest.fixture()
def client(db_session):
    def override_get_db():
        try:
            yield db_session
        finally:
            pass

    app.dependency_overrides[get_db] = override_get_db
    with TestClient(app) as c:
        yield c
    app.dependency_overrides.clear()


@pytest.fixture()
def sample_products(db_session):
    """Создаёт два товара: обычный и скрытый / Create visible and hidden products."""
    p_visible = models.Product(
        sku="ST-1001",
        category="Наручные часы",
        subcategory="Кварцевые",
        name="Часы классические ST-1001",
        specs="Кварц, сталь",
        retail_price=150.0,
        wholesale_price=95.0,
        min_wholesale_qty=5,
        stock=10,
        is_hidden=False,
    )
    p_hidden = models.Product(
        sku="ST-9999",
        category="Будильники",
        name="Скрытый товар",
        specs="Тест",
        retail_price=50.0,
        wholesale_price=30.0,
        min_wholesale_qty=2,
        stock=5,
        is_hidden=True,
    )
    db_session.add_all([p_visible, p_hidden])
    db_session.commit()
    db_session.refresh(p_visible)
    db_session.refresh(p_hidden)
    return {"visible": p_visible, "hidden": p_hidden}


@pytest.fixture()
def users_and_tokens(db_session):
    """Создаёт розничного, оптового (approved) и админ-пользователя с JWT."""
    retail_user = models.User(
        role="retail",
        email="retail@test.by",
        hashed_password=hash_password("Pass12345"),
        full_name="Иван Розница",
        phone="+375291111111",
    )
    wholesale_user = models.User(
        role="wholesale",
        wholesale_status="approved",
        email="opt@test.by",
        hashed_password=hash_password("Pass12345"),
        full_name="ООО ТестОпт",
        phone="+375292222222",
        unp="690876665",
        company_name="ООО ТестОпт",
    )
    admin_user = models.User(
        role="admin",
        wholesale_status="approved",
        email="admin@test.by",
        hashed_password=hash_password("Pass12345"),
        full_name="Админ",
        phone="+375293333333",
    )
    db_session.add_all([retail_user, wholesale_user, admin_user])
    db_session.commit()

    db_session.refresh(retail_user)
    db_session.refresh(wholesale_user)
    db_session.refresh(admin_user)

    return {
        "retail": (retail_user, security.create_access_token(retail_user.id, retail_user.role)),
        "wholesale": (wholesale_user, security.create_access_token(wholesale_user.id, wholesale_user.role)),
        "admin": (admin_user, security.create_access_token(admin_user.id, admin_user.role)),
    }


