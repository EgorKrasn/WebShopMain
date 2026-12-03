from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException, Request
from sqlalchemy.orm import Session

import models
import schemas
import security
import telegram_service
from database import get_db
from rate_limit import limiter

router = APIRouter(prefix="/api/orders", tags=["orders"])


@router.post("")
@limiter.limit("5/minute")
def create_order(
    request: Request,
    payload: schemas.OrderCreateRequest,
    background_tasks: BackgroundTasks,
    current_user: models.User | None = Depends(security.get_current_user_optional),
    db: Session = Depends(get_db),
):
    is_approved_wholesale = bool(
        current_user
        and current_user.role == "wholesale"
        and current_user.wholesale_status == "approved"
    )
    effective_role = "wholesale" if is_approved_wholesale else "retail"

    if effective_role == "wholesale":
        effective_delivery_method = "manager"
    else:
        if payload.delivery.method not in ("europost", "pickup"):
            raise HTTPException(status_code=400, detail="Некорректный способ доставки")
        effective_delivery_method = payload.delivery.method

    is_europost = effective_delivery_method == "europost"
    initial_status = "europost_pending" if is_europost else "processing"

    new_order = models.Order(
        number="TEMP",
        user_id=current_user.id if current_user else None,
        role=effective_role,
        status=initial_status,
        recipient_name=payload.recipient.full_name.strip(),
        recipient_phone=payload.recipient.phone.strip(),
        delivery_method=effective_delivery_method,
        delivery_city=payload.delivery.city.strip() if (is_europost and payload.delivery.city) else None,
        delivery_office=payload.delivery.office.strip() if (is_europost and payload.delivery.office) else None,
        company_name=current_user.company_name if is_approved_wholesale else None,
        unp=current_user.unp if is_approved_wholesale else None,
        comment=payload.comment.strip() if payload.comment else None,
        products_total_byn=0.0,
    )
    db.add(new_order)
    db.flush()

    new_order.number = f"СТ-{new_order.id:04d}"
    calculated_total = 0.0

    for item in payload.items:
        product = db.query(models.Product).filter(models.Product.id == item.product_id).first()
        if not product:
            db.rollback()
            raise HTTPException(status_code=404, detail=f"Товар «{item.name}» не найден в каталоге")
        if product.is_hidden:
            db.rollback()
            raise HTTPException(status_code=400, detail=f"Товар «{product.name}» временно снят с продажи")

        if product.stock < item.quantity:
            db.rollback()
            raise HTTPException(
                status_code=400,
                detail=f"Недостаточно товара «{product.name}» на складе (доступно: {product.stock} шт.)",
            )
        if is_approved_wholesale and item.quantity < (product.min_wholesale_qty or 1):
            db.rollback()
            raise HTTPException(
                status_code=400,
                detail=f"Минимальная оптовая партия для «{product.name}» — {product.min_wholesale_qty} шт.",
            )

        actual_unit_price = product.wholesale_price if is_approved_wholesale else product.retail_price
        calculated_total += actual_unit_price * item.quantity
        product.stock -= item.quantity

        db.add(
            models.OrderItem(
                order_id=new_order.id,
                product_id=product.id,
                sku=product.sku,
                name=product.name,
                quantity=item.quantity,
                unit_price=actual_unit_price,
            )
        )

    new_order.products_total_byn = round(calculated_total, 2)
    db.commit()
    db.refresh(new_order)

    # Текст доставки для уведомления / Delivery text for notification
    if effective_delivery_method == "europost":
        delivery_text = f"Европочта (г. {new_order.delivery_city}, {new_order.delivery_office})"
    elif effective_delivery_method == "manager":
        delivery_text = "Опт (обсуждается с менеджером)"
    else:
        delivery_text = "Самовывоз (ЭКСПОБЕЛ, пав. 218/219)"

    order_items_snapshot = [
        {"sku": i.sku, "name": i.name, "quantity": i.quantity, "unit_price": i.unit_price}
        for i in new_order.items
    ]

    background_tasks.add_task(
        telegram_service.send_new_order_telegram,
        order_number=new_order.number,
        created_at_str=new_order.created_at.strftime("%d.%m.%Y %H:%M"),
        role=new_order.role,
        recipient_name=new_order.recipient_name,
        recipient_phone=new_order.recipient_phone,
        delivery_text=delivery_text,
        total_byn=new_order.products_total_byn,
        items=order_items_snapshot,
        company_name=new_order.company_name,
        unp=new_order.unp,
        comment=new_order.comment,
    )

    return {
        "id": new_order.id,
        "number": new_order.number,
        "status": new_order.status,
        "createdAt": new_order.created_at.strftime("%d.%m.%Y %H:%M"),
    }


@router.get("")
def get_my_orders(
    current_user: models.User = Depends(security.get_current_user_required),
    db: Session = Depends(get_db),
):
    orders = (
        db.query(models.Order)
        .filter(models.Order.user_id == current_user.id)
        .order_by(models.Order.id.desc())
        .all()
    )
    return [
        {
            "id": o.id,
            "number": o.number,
            "createdAt": o.created_at.strftime("%d.%m.%Y %H:%M"),
            "status": o.status,
            "trackCode": o.track_code,
            "recipient": {"full_name": o.recipient_name, "phone": o.recipient_phone},
            "delivery": {"method": o.delivery_method, "city": o.delivery_city, "office": o.delivery_office},
            "products_total_byn": o.products_total_byn,
            "items": [
                {
                    "product_id": i.product_id,
                    "sku": i.sku,
                    "name": i.name,
                    "quantity": i.quantity,
                    "unit_price": i.unit_price,
                }
                for i in o.items
            ],
        }
        for o in orders
    ]