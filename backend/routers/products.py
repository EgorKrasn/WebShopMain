from fastapi import APIRouter, Depends, Request
from sqlalchemy.orm import Session

import models
import security
from database import get_db
#from rate_limit import limiter

router = APIRouter(prefix="/api", tags=["public"])


@router.get("/products")
#@limiter.limit("60/minute")
def get_products(
    request: Request,
    current_user: models.User | None = Depends(security.get_current_user_optional),
    db: Session = Depends(get_db),
):
    is_admin = bool(current_user and current_user.role == "admin")
    query = db.query(models.Product)
    if not is_admin:
        query = query.filter(models.Product.is_hidden == False)  # noqa: E712

    items = query.all()

    # Индексация вариантов по group_id / Index variants by group_id
    groups: dict[str, list[models.Product]] = {}
    for p in items:
        if p.group_id:
            groups.setdefault(p.group_id, []).append(p)

    result = []
    for p in items:
        variants = []
        if p.group_id and len(groups.get(p.group_id, [])) > 1:
            variants = [
                {
                    "id": v.id,
                    "sku": v.sku,
                    "colorName": v.color_name or v.name,
                    "image": v.image,
                    "icon": v.icon,
                    "stock": v.stock,
                }
                for v in groups[p.group_id]
            ]

        product_attributes = p.attributes
        if not product_attributes:
            product_attributes = []
            if p.specs:
                product_attributes.append({"label": "Кратко", "value": p.specs})
            if p.mechanism:
                product_attributes.append({"label": "Механизм", "value": p.mechanism})
            if p.case_material:
                product_attributes.append({"label": "Материал", "value": p.case_material})
            if p.warranty:
                product_attributes.append({"label": "Гарантия", "value": p.warranty})

        discount_percent = 0
        if p.old_retail_price and p.old_retail_price > p.retail_price and p.retail_price > 0:
            discount_percent = round((1 - p.retail_price / p.old_retail_price) * 100)

        result.append(
            {
                "id": p.id,
                "sku": p.sku,
                "groupId": p.group_id,
                "colorName": p.color_name,
                "category": p.category,
                "subcategory": p.subcategory,
                "name": p.name,
                "specs": p.specs,
                "description": p.description,
                "mechanism": p.mechanism,
                "caseMaterial": p.case_material,
                "warranty": p.warranty,
                "attributes": product_attributes,
                "icon": p.icon,
                "image": p.image,
                "retailPrice": p.retail_price,
                "wholesalePrice": p.wholesale_price,
                "oldRetailPrice": p.old_retail_price,
                "oldWholesalePrice": p.old_wholesale_price,
                "promoLabel": p.promo_label,
                "discountPercent": discount_percent,
                "minWholesaleQty": p.min_wholesale_qty,
                "stock": p.stock,
                "variants": variants,
                "isHidden": bool(p.is_hidden),
            }
        )

    return result


@router.get("/categories")
def get_categories(db: Session = Depends(get_db)):
    cats = (
        db.query(models.Category)
        .order_by(models.Category.sort_order.asc(), models.Category.id.asc())
        .all()
    )
    return [
        {
            "id": c.id,
            "name": c.name,
            "icon": c.icon,
            "subcategories": c.subcategories or [],
            "sortOrder": c.sort_order,
        }
        for c in cats
    ]