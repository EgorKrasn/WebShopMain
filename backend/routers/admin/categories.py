from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

import models
import schemas
import security
from database import get_db

router = APIRouter(prefix="/api/admin/categories", tags=["admin:categories"])


@router.post("")
def admin_create_category(
    payload: schemas.CategoryUpsertSchema,
    admin: models.User = Depends(security.get_current_admin_required),
    db: Session = Depends(get_db),
):
    name = (payload.name or "").strip()
    if not name:
        raise HTTPException(status_code=400, detail="Укажите название категории")

    existing = db.query(models.Category).filter(models.Category.name == name).first()
    if existing:
        raise HTTPException(status_code=400, detail="Категория с таким названием уже существует")

    clean_subs = [str(s).strip() for s in (payload.subcategories or []) if str(s).strip()]

    new_cat = models.Category(
        name=name,
        icon=(payload.icon or "⌚").strip(),
        subcategories=clean_subs,
        sort_order=int(payload.sortOrder or 0),
    )
    db.add(new_cat)
    db.commit()
    db.refresh(new_cat)
    return {"ok": True, "id": new_cat.id}


@router.put("/{category_id}")
def admin_update_category(
    category_id: int,
    payload: schemas.CategoryUpsertSchema,
    admin: models.User = Depends(security.get_current_admin_required),
    db: Session = Depends(get_db),
):
    cat = db.query(models.Category).filter(models.Category.id == category_id).first()
    if not cat:
        raise HTTPException(status_code=404, detail="Категория не найдена")

    old_name = cat.name
    new_name = (payload.name or "").strip()
    if not new_name:
        raise HTTPException(status_code=400, detail="Название категории не может быть пустым")

    if new_name != old_name:
        duplicate = db.query(models.Category).filter(models.Category.name == new_name).first()
        if duplicate:
            raise HTTPException(status_code=400, detail="Категория с таким названием уже существует")
        cat.name = new_name
        # Каскадно переименовываем категорию во всех товарах / Cascade rename across products
        db.query(models.Product).filter(models.Product.category == old_name).update(
            {"category": new_name}
        )

    if payload.icon:
        cat.icon = str(payload.icon).strip()

    if payload.subcategories is not None:
        cat.subcategories = [str(s).strip() for s in payload.subcategories if str(s).strip()]

    if payload.sortOrder is not None:
        cat.sort_order = int(payload.sortOrder or 0)

    db.commit()
    return {"ok": True}


@router.delete("/{category_id}")
def admin_delete_category(
    category_id: int,
    admin: models.User = Depends(security.get_current_admin_required),
    db: Session = Depends(get_db),
):
    cat = db.query(models.Category).filter(models.Category.id == category_id).first()
    if not cat:
        raise HTTPException(status_code=404, detail="Категория не найдена")
    db.delete(cat)
    db.commit()
    return {"ok": True}