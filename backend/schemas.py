from pydantic import BaseModel, EmailStr, Field, field_validator
from typing import Optional, List


class RegisterRequest(BaseModel):
    role: str = "retail"
    email: EmailStr
    password: str = Field(..., min_length=1, max_length=128)
    full_name: str = Field(..., min_length=2, max_length=120)
    phone: Optional[str] = Field(None, max_length=30)
    unp: Optional[str] = Field(None, max_length=20)
    company_name: Optional[str] = Field(None, max_length=200)
    legal_address: Optional[str] = Field(None, max_length=300)
    personal_data_consent: bool = Field(...)

    @field_validator("password")
    @classmethod
    def validate_password_by_role(cls, v, info):
        role = info.data.get("role", "retail")
        if role == "wholesale":
            if len(v) < 8:
                raise ValueError("Пароль должен содержать минимум 8 символов")
        else:
            if len(v) < 8:
                raise ValueError("Пароль должен содержать минимум 8 символов")
        return v

    @field_validator("personal_data_consent")
    @classmethod
    def validate_register_consent(cls, v):
        if v is not True:
            raise ValueError("Необходимо дать согласие на обработку персональных данных")
        return v

    @field_validator("unp")
    @classmethod
    def validate_unp(cls, v, info):
        if info.data.get("role") == "wholesale":
            if not v or not v.isdigit() or len(v) != 9:
                raise ValueError("УНП для Беларуси должен состоять ровно из 9 цифр")
        return v



class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=1, max_length=128)


class OrderItemSchema(BaseModel):
    product_id: int = Field(..., gt=0)
    sku: str = Field(..., max_length=50)
    name: str = Field(..., max_length=250)
    quantity: int = Field(..., ge=1, le=10000)  # Строго >= 1 шт.!
    unit_price: float = Field(..., ge=0)


class RecipientSchema(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=150)
    phone: str = Field(..., min_length=5, max_length=30)


class DeliverySchema(BaseModel):
    method: str = Field(..., pattern="^(europost|pickup|manager)$")
    city: Optional[str] = Field(None, max_length=100)
    office: Optional[str] = Field(None, max_length=200)
    address: Optional[str] = Field(None, max_length=300)


class LegalEntitySchema(BaseModel):
    company_name: Optional[str] = Field(None, max_length=200)
    unp: Optional[str] = Field(None, max_length=20)


class OrderCreateRequest(BaseModel):
    user_id: Optional[int] = None
    role: str = "retail"
    recipient: RecipientSchema
    delivery: DeliverySchema
    legal_entity: Optional[LegalEntitySchema] = None
    comment: Optional[str] = Field(None, max_length=500)
    products_total_byn: float = Field(..., ge=0)
    items: List[OrderItemSchema] = Field(..., min_length=1, max_length=100)
    personal_data_consent: bool = Field(...)

    @field_validator("personal_data_consent")
    @classmethod
    def validate_order_consent(cls, v):
        if v is not True:
            raise ValueError("Необходимо подтвердить согласие на обработку персональных данных")
        return v



class SwitchRoleRequest(BaseModel):
    role: str = Field(..., pattern="^(retail|wholesale)$")
    unp: Optional[str] = Field(None, max_length=20)
    company_name: Optional[str] = Field(None, max_length=200)

    @field_validator("unp")
    @classmethod
    def validate_switch_unp(cls, v, info):
        if info.data.get("role") == "wholesale":
            if not v or not v.isdigit() or len(v) != 9:
                raise ValueError("УНП для Беларуси должен состоять ровно из 9 цифр")
        return v

class ForgotPasswordRequest(BaseModel):
    email: EmailStr


class ResetPasswordRequest(BaseModel):
    email: EmailStr
    code: str = Field(..., min_length=6, max_length=6)
    new_password: str = Field(..., min_length=8, max_length=128)

    @field_validator("code")
    @classmethod
    def validate_reset_code(cls, v):
        clean = v.strip()
        if not clean.isdigit() or len(clean) != 6:
            raise ValueError("Код должен состоять из 6 цифр")
        return clean



# ==========================================
# Админ-панель: строгие схемы запросов
# Admin panel: strict request schemas
# ==========================================

from pydantic import ConfigDict


class WholesaleDecisionSchema(BaseModel):
    """Решение по заявке юрлица / Wholesale application decision."""
    model_config = ConfigDict(extra="forbid")
    decision: str = Field(..., pattern="^(approved|rejected)$")


class AdminOrderPatchSchema(BaseModel):
    """Частичное обновление заказа / Partial order update."""
    model_config = ConfigDict(extra="forbid")
    status: Optional[str] = Field(None, max_length=40)
    trackCode: Optional[str] = Field(None, max_length=100)


class VisibilityPatchSchema(BaseModel):
    """Переключение видимости товара / Product visibility toggle."""
    model_config = ConfigDict(extra="forbid")
    isHidden: Optional[bool] = None


class ProductUpsertSchema(BaseModel):
    """
    Создание/обновление товара (все поля опциональны для PUT).
    Create/update product (all fields optional for PUT).
    """
    model_config = ConfigDict(extra="forbid")

    sku: Optional[str] = Field(None, max_length=50)
    groupId: Optional[str] = Field(None, max_length=100)
    colorName: Optional[str] = Field(None, max_length=100)
    category: Optional[str] = Field(None, max_length=150)
    subcategory: Optional[str] = Field(None, max_length=150)
    name: Optional[str] = Field(None, max_length=250)
    specs: Optional[str] = Field(None, max_length=1000)
    description: Optional[str] = Field(None, max_length=5000)
    attributes: Optional[List[dict]] = None
    icon: Optional[str] = Field(None, max_length=50)
    image: Optional[str] = Field(None, max_length=500)
    retailPrice: Optional[float] = Field(None, ge=0)
    wholesalePrice: Optional[float] = Field(None, ge=0)
    oldRetailPrice: Optional[float] = Field(None, ge=0)
    oldWholesalePrice: Optional[float] = Field(None, ge=0)
    promoLabel: Optional[str] = Field(None, max_length=100)
    minWholesaleQty: Optional[int] = Field(None, ge=1, le=100000)
    stock: Optional[int] = Field(None, ge=0, le=1000000)
    isHidden: Optional[bool] = None


class BulkDeleteSchema(BaseModel):
    """Массовое удаление товаров / Bulk delete products."""
    model_config = ConfigDict(extra="forbid")
    ids: List[int] = Field(..., min_length=1, max_length=10000)


class BulkUpdateItemSchema(BaseModel):
    """Строка массового обновления / Bulk update row."""
    model_config = ConfigDict(extra="forbid")
    sku: str = Field(..., min_length=1, max_length=50)
    retailPrice: Optional[float] = Field(None, ge=0)
    wholesalePrice: Optional[float] = Field(None, ge=0)
    stockValue: Optional[int] = None


class BulkUpdateSchema(BaseModel):
    """Массовое обновление цен/остатков / Bulk price & stock update."""
    model_config = ConfigDict(extra="forbid")
    stockMode: str = Field("add", pattern="^(add|replace)$")
    items: List[BulkUpdateItemSchema] = Field(..., min_length=1, max_length=10000)


class BulkCreateItemSchema(BaseModel):
    """Строка массового создания товара / Bulk create row."""
    model_config = ConfigDict(extra="forbid")
    sku: str = Field(..., min_length=1, max_length=50)
    name: str = Field(..., min_length=1, max_length=250)
    category: str = Field(..., min_length=1, max_length=150)
    subcategory: Optional[str] = Field(None, max_length=150)
    groupId: Optional[str] = Field(None, max_length=100)
    colorName: Optional[str] = Field(None, max_length=100)
    specs: Optional[str] = Field(None, max_length=1000)
    description: Optional[str] = Field(None, max_length=5000)
    retailPrice: Optional[float] = Field(None, ge=0)
    wholesalePrice: Optional[float] = Field(None, ge=0)
    oldRetailPrice: Optional[float] = None
    oldWholesalePrice: Optional[float] = None
    promoLabel: Optional[str] = Field(None, max_length=100)
    minWholesaleQty: Optional[int] = Field(None, ge=1, le=100000)
    stock: Optional[int] = Field(None, ge=0, le=1000000)
    isHidden: Optional[bool] = None


class BulkCreateSchema(BaseModel):
    """Массовое создание товаров / Bulk create products."""
    model_config = ConfigDict(extra="forbid")
    items: List[BulkCreateItemSchema] = Field(..., min_length=1, max_length=10000)


class CategoryUpsertSchema(BaseModel):
    """Создание/обновление категории / Category upsert."""
    model_config = ConfigDict(extra="forbid")
    name: Optional[str] = Field(None, max_length=150)
    icon: Optional[str] = Field(None, max_length=50)
    subcategories: Optional[List[str]] = None
    sortOrder: Optional[int] = Field(None, ge=0, le=100000)