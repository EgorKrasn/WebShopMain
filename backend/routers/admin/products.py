from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

import models
import schemas
import security
from database import get_db

router = APIRouter(prefix="/api/admin/products", tags=["admin:products"])


@router.post("")
def admin_create_product(
    payload: schemas.ProductUpsertSchema,
    admin: models.User = Depends(security.get_current_admin_required),
    db: Session = Depends(get_db),
):
    sku = (payload.sku or "").strip()
    if not sku:
        raise HTTPException(status_code=400, detail="Укажите артикул (SKU)")

    existing = db.query(models.Product).filter(models.Product.sku == sku).first()
    if existing:
        raise HTTPException(status_code=400, detail=f"Товар с артикулом {sku} уже существует")

    try:
        new_product = models.Product(
            sku=sku,
            group_id=(payload.groupId or "").strip() or None,
            color_name=(payload.colorName or "").strip() or None,
            category=(payload.category or "Наручные часы").strip(),
            subcategory=(payload.subcategory or "").strip() or None,
            name=(payload.name or "").strip(),
            specs=(payload.specs or "").strip(),
            description=(payload.description or "").strip() or None,
            attributes=payload.attributes or None,
            icon=(payload.icon or "⌚").strip(),
            image=(payload.image or "").strip() or None,
            retail_price=max(0.0, float(payload.retailPrice or 0)),
            wholesale_price=max(0.0, float(payload.wholesalePrice or 0)),
            min_wholesale_qty=max(1, int(payload.minWholesaleQty or 5)),
            stock=max(0, int(payload.stock or 0)),
            old_retail_price=payload.oldRetailPrice,
            old_wholesale_price=payload.oldWholesalePrice,
            promo_label=(payload.promoLabel or "").strip() or None,
            is_hidden=bool(payload.isHidden or False),
        )
        db.add(new_product)
        db.commit()
        db.refresh(new_product)
        return {"ok": True, "id": new_product.id}
    except Exception as e:
        db.rollback()
        # Не отдаём клиенту сырой текст ошибки БД / Never leak raw DB error text
        print(f"[ADMIN PRODUCT CREATE ERROR] {e}")
        raise HTTPException(
            status_code=400,
            detail="Не удалось сохранить товар. Проверьте данные и попробуйте снова.",
        )


@router.put("/{product_id}")
def admin_update_product(
    product_id: int,
    payload: schemas.ProductUpsertSchema,
    admin: models.User = Depends(security.get_current_admin_required),
    db: Session = Depends(get_db),
):
    product = db.query(models.Product).filter(models.Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Товар не найден")

    data = payload.model_dump(exclude_unset=True)

    if "sku" in data and data["sku"]:
        product.sku = data["sku"].strip()
    if "groupId" in data:
        product.group_id = (data["groupId"] or "").strip() or None
    if "colorName" in data:
        product.color_name = (data["colorName"] or "").strip() or None
    if "category" in data and data["category"]:
        product.category = data["category"].strip()
    if "subcategory" in data:
        product.subcategory = (data["subcategory"] or "").strip() or None
    if "name" in data and data["name"]:
        product.name = data["name"].strip()
    if "specs" in data:
        product.specs = (data["specs"] or "").strip()
    if "description" in data:
        product.description = (data["description"] or "").strip() or None
    if "attributes" in data:
        product.attributes = data["attributes"]
    if "image" in data:
        product.image = (data["image"] or "").strip() or None
    if "retailPrice" in data:
        product.retail_price = max(0.0, float(data["retailPrice"]))
    if "wholesalePrice" in data:
        product.wholesale_price = max(0.0, float(data["wholesalePrice"]))
    if "minWholesaleQty" in data:
        product.min_wholesale_qty = max(1, int(data["minWholesaleQty"]))
    if "stock" in data:
        product.stock = max(0, int(data["stock"]))
    if "oldRetailPrice" in data:
        # Валидатор в схеме уже превратил 0 / "0" / "" в None
        product.old_retail_price = data["oldRetailPrice"]
    if "oldWholesalePrice" in data:
        product.old_wholesale_price = data["oldWholesalePrice"]
    if "promoLabel" in data:
        product.promo_label = (data["promoLabel"] or "").strip() or None
    if "isHidden" in data:
        product.is_hidden = bool(data["isHidden"])

    db.commit()
    return {"ok": True}


@router.patch("/{product_id}/visibility")
def admin_toggle_product_visibility(
    product_id: int,
    payload: schemas.VisibilityPatchSchema,
    admin: models.User = Depends(security.get_current_admin_required),
    db: Session = Depends(get_db),
):
    product = db.query(models.Product).filter(models.Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Товар не найден")

    if payload.isHidden is not None:
        product.is_hidden = payload.isHidden
    else:
        product.is_hidden = not bool(product.is_hidden)

    db.commit()
    return {"ok": True, "id": product.id, "isHidden": bool(product.is_hidden)}


@router.delete("/{product_id}")
def admin_delete_product(
    product_id: int,
    admin: models.User = Depends(security.get_current_admin_required),
    db: Session = Depends(get_db),
):
    product = db.query(models.Product).filter(models.Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Товар не найден")
    db.delete(product)
    db.commit()
    return {"ok": True}


@router.post("/bulk-delete")
def admin_bulk_delete_products(
    payload: schemas.BulkDeleteSchema,
    admin: models.User = Depends(security.get_current_admin_required),
    db: Session = Depends(get_db),
):
    # Отсекаем нули/отрицательные ID / Drop zero/negative IDs
    clean_ids = [i for i in payload.ids if isinstance(i, int) and i > 0]
    if not clean_ids:
        raise HTTPException(status_code=400, detail="Не выбраны товары для удаления")

    products = db.query(models.Product).filter(models.Product.id.in_(clean_ids)).all()

    deleted_count = 0
    skipped_skus: list[str] = []

    for p in products:
        # Удаляем только нулевые по остатку И скрытые / Only zero-stock hidden products
        if (p.stock or 0) <= 0 and bool(p.is_hidden):
            db.delete(p)
            deleted_count += 1
        else:
            skipped_skus.append(p.sku)

    db.commit()
    return {"ok": True, "deletedCount": deleted_count, "skippedSkus": skipped_skus}


@router.post("/bulk-update")
def admin_bulk_update_products(
    payload: schemas.BulkUpdateSchema,
    admin: models.User = Depends(security.get_current_admin_required),
    db: Session = Depends(get_db),
):
    stock_mode = payload.stockMode  # уже проверен regex ^(add|replace)$

    updated_count = 0
    not_found_skus: list[str] = []

    try:
        for row in payload.items:
            sku = (row.sku or "").strip()
            if not sku:
                continue

            product = db.query(models.Product).filter(models.Product.sku == sku).first()
            if not product:
                not_found_skus.append(sku)
                continue

            changed = False

            if row.retailPrice is not None:
                product.retail_price = max(0.0, round(float(row.retailPrice), 2))
                changed = True

            if row.wholesalePrice is not None:
                product.wholesale_price = max(0.0, round(float(row.wholesalePrice), 2))
                changed = True

            if row.stockValue is not None:
                val = int(float(row.stockValue))
                if stock_mode == "add":
                    product.stock = max(0, (product.stock or 0) + val)
                else:
                    product.stock = max(0, val)
                changed = True

            if changed:
                updated_count += 1

        db.commit()
    except ValueError:
        db.rollback()
        raise HTTPException(status_code=400, detail="Ошибка формата чисел в таблице Excel")
    except Exception as e:
        db.rollback()
        print(f"[ADMIN BULK UPDATE ERROR] {e}")
        raise HTTPException(status_code=400, detail="Ошибка массового обновления. Проверьте данные.")

    return {"ok": True, "updatedCount": updated_count, "notFoundSkus": not_found_skus}


@router.post("/bulk-create")
def admin_bulk_create_products(
    payload: schemas.BulkCreateSchema,
    admin: models.User = Depends(security.get_current_admin_required),
    db: Session = Depends(get_db),
):
    existing_skus = {
        row[0].strip().lower()
        for row in db.query(models.Product.sku).all()
        if row[0]
    }
    valid_categories = {
        row[0].strip()
        for row in db.query(models.Category.name).all()
        if row[0]
    }

    created_count = 0
    skipped: list[str] = []
    seen_in_batch: set[str] = set()

    try:
        for idx, row in enumerate(payload.items, start=1):
            sku = (row.sku or "").strip()
            name = (row.name or "").strip()
            category = (row.category or "").strip()

            if not sku or not name:
                skipped.append(f"Строка {idx}: не указан артикул или наименование")
                continue

            sku_lower = sku.lower()
            if sku_lower in existing_skus or sku_lower in seen_in_batch:
                skipped.append(f"Арт. {sku}: уже существует")
                continue

            if not category or (valid_categories and category not in valid_categories):
                skipped.append(f"Арт. {sku}: категория «{category or 'пусто'}» не найдена в каталоге")
                continue

            retail_price = max(0.0, round(float(row.retailPrice or 0), 2))
            wholesale_price = max(0.0, round(float(row.wholesalePrice or 0), 2))
            min_wholesale_qty = max(1, int(float(row.minWholesaleQty or 5)))
            stock = max(0, int(float(row.stock or 0)))

            new_product = models.Product(
                sku=sku,
                group_id=(row.groupId or "").strip() or None,
                color_name=(row.colorName or "").strip() or None,
                category=category,
                subcategory=(row.subcategory or "").strip() or None,
                name=name,
                specs=(row.specs or "").strip(),
                description=(row.description or "").strip() or None,
                icon="⌚",
                image=None,
                retail_price=retail_price,
                wholesale_price=wholesale_price,
                old_retail_price=row.oldRetailPrice,
                old_wholesale_price=row.oldWholesalePrice,
                promo_label=(row.promoLabel or "").strip() or None,
                min_wholesale_qty=min_wholesale_qty,
                stock=stock,
                is_hidden=bool(row.isHidden or False),
            )
            db.add(new_product)
            seen_in_batch.add(sku_lower)
            created_count += 1

        db.commit()
    except ValueError:
        db.rollback()
        raise HTTPException(status_code=400, detail="Ошибка числового значения (цена, остаток или мин. партия)")
    except Exception as e:
        db.rollback()
        print(f"[ADMIN BULK CREATE ERROR] {e}")
        raise HTTPException(status_code=400, detail="Ошибка массового создания товаров. Проверьте данные.")

    return {"ok": True, "createdCount": created_count, "skipped": skipped}