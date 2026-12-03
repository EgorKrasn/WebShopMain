from fastapi import HTTPException
from sqlalchemy.orm import Session

import models


def adjust_order_stock(db: Session, order: models.Order, restore: bool) -> None:
    """
    Скорректировать остатки по позициям заказа.
    Adjust product stock for the given order items.

    restore=True  -> вернуть товары на склад (+quantity)
    restore=False -> списать со склада (-quantity)

    :raises HTTPException(400): если при списании не хватает остатка.
    """
    for item in order.items:
        product = db.query(models.Product).filter(models.Product.id == item.product_id).first()
        if not product:
            continue
        if restore:
            product.stock = (product.stock or 0) + item.quantity
        else:
            if (product.stock or 0) < item.quantity:
                raise HTTPException(
                    status_code=400,
                    detail=(
                        f"Недостаточно товара «{product.name}» на складе "
                        f"для возобновления заказа (доступно: {product.stock} шт.)"
                    ),
                )
            product.stock -= item.quantity


def order_to_admin_dict(order: models.Order) -> dict:
    """
    Сериализация заказа в JSON для админ-панели
    (включает поля юрлица и комментарий).
    Serialize order for the admin panel (includes wholesale fields and comment).
    """
    return {
        "id": order.id,
        "number": order.number,
        "createdAt": order.created_at.strftime("%d.%m.%Y %H:%M"),
        "role": order.role,
        "status": order.status,
        "trackCode": order.track_code,
        "companyName": order.company_name,
        "unp": order.unp,
        "comment": order.comment,
        "recipient": {
            "full_name": order.recipient_name,
            "phone": order.recipient_phone,
        },
        "delivery": {
            "method": order.delivery_method,
            "city": order.delivery_city,
            "office": order.delivery_office,
        },
        "products_total_byn": order.products_total_byn,
        "items": [
            {
                "product_id": i.product_id,
                "sku": i.sku,
                "name": i.name,
                "quantity": i.quantity,
                "unit_price": i.unit_price,
            }
            for i in order.items
        ],
    }