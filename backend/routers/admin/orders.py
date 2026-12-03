from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

import models
import schemas
import security
from database import get_db
from services.order_service import adjust_order_stock, order_to_admin_dict

router = APIRouter(prefix="/api/admin/orders", tags=["admin:orders"])


@router.get("")
def admin_get_all_orders(
    status_filter: str = "active",  # 'active' | 'archive' / 'completed'
    limit: int = 20,
    offset: int = 0,
    admin: models.User = Depends(security.get_current_admin_required),
    db: Session = Depends(get_db),
):
    query = db.query(models.Order)

    if status_filter in ("completed", "archive"):
        query = query.filter(models.Order.status.in_(["completed", "cancelled"]))
    elif status_filter == "active":
        query = query.filter(models.Order.status.notin_(["completed", "cancelled"]))

    total_count = query.count()
    safe_limit = min(max(0, limit), 100)     # защита от огромных выборок / cap page size
    safe_offset = max(0, offset)

    orders = (
        query.order_by(models.Order.id.desc())
        .offset(safe_offset)
        .limit(safe_limit)
        .all()
    )

    items_list = [order_to_admin_dict(o) for o in orders]
    return {
        "items": items_list,
        "total": total_count,
        "hasMore": (safe_offset + len(items_list)) < total_count,
    }


@router.delete("/{order_id}")
def admin_delete_order(
    order_id: int,
    admin: models.User = Depends(security.get_current_admin_required),
    db: Session = Depends(get_db),
):
    order = db.query(models.Order).filter(models.Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Заказ не найден")

    # Возвращаем остатки на склад только для заказов «в работе»
    # Restore stock only for non-finalised orders
    if order.status not in ("cancelled", "completed"):
        adjust_order_stock(db, order, restore=True)

    db.delete(order)
    db.commit()
    return {"ok": True}


@router.patch("/{order_id}")
def admin_update_order(
    order_id: int,
    payload: schemas.AdminOrderPatchSchema,
    admin: models.User = Depends(security.get_current_admin_required),
    db: Session = Depends(get_db),
):
    order = db.query(models.Order).filter(models.Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Заказ не найден")

    # exclude_unset=True — работаем только с полями, которые реально пришли
    # exclude_unset=True — operate only on fields actually provided by the client
    data = payload.model_dump(exclude_unset=True)

    old_status = order.status
    new_status = data.get("status")

    if new_status and new_status != old_status:
        # Отмена -> возвращаем остатки / Cancellation -> restore stock
        if new_status == "cancelled" and old_status != "cancelled":
            adjust_order_stock(db, order, restore=True)
        # Возврат из отмены -> снова списываем / Reactivation -> deduct stock
        elif old_status == "cancelled" and new_status != "cancelled":
            adjust_order_stock(db, order, restore=False)
        order.status = new_status

    if "trackCode" in data:
        order.track_code = (data["trackCode"] or "").strip() or None

    db.commit()
    return {"ok": True}