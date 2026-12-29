import models


def _auth_header(token: str) -> dict:
    return {"Authorization": f"Bearer {token}"}


def test_retail_order_deducts_and_restores_stock(client, db_session, sample_products, users_and_tokens):
    """
    Проверяет полный цикл заказа:
    1) Списание остатков при оформлении;
    2) Возврат остатков при отмене (cancelled);
    3) Повторное списание при возврате заказа в работу (accepted).
    """
    product = sample_products["visible"]
    _, admin_token = users_and_tokens["admin"]

    order_payload = {
        "role": "retail",
        "recipient": {"full_name": "Алексей Петров", "phone": "+375291234567"},
        "delivery": {"method": "pickup"},
        "products_total_byn": 300.0,
        "personal_data_consent": True,
        "items": [
            {
                "product_id": product.id,
                "sku": product.sku,
                "name": product.name,
                "quantity": 3,
                "unit_price": 150.0,
            }
        ],
    }

    res = client.post("/api/orders", json=order_payload)
    assert res.status_code == 200
    order_id = res.json()["id"]

    # Остаток должен уменьшиться с 10 до 7
    db_session.refresh(product)
    assert product.stock == 7

    # Переводим заказ в статус "cancelled" -> остаток возвращается (7 + 3 = 10)
    patch_cancel = client.patch(
        f"/api/admin/orders/{order_id}",
        json={"status": "cancelled"},
        headers=_auth_header(admin_token),
    )
    assert patch_cancel.status_code == 200
    db_session.refresh(product)
    assert product.stock == 10

    # Возвращаем заказ в "accepted" -> остаток снова списывается (10 - 3 = 7)
    patch_reopen = client.patch(
        f"/api/admin/orders/{order_id}",
        json={"status": "accepted", "trackCode": "BY999888"},
        headers=_auth_header(admin_token),
    )
    assert patch_reopen.status_code == 200
    db_session.refresh(product)
    assert product.stock == 7


def test_wholesale_order_enforces_min_qty(client, sample_products, users_and_tokens):
    """Оптовый заказ отклоняется, если количество меньше min_wholesale_qty."""
    product = sample_products["visible"]  # min_wholesale_qty = 5
    _, wholesale_token = users_and_tokens["wholesale"]

    payload = {
        "role": "wholesale",
        "recipient": {"full_name": "ООО ТестОпт", "phone": "+375292222222"},
        "delivery": {"method": "manager"},
        "products_total_byn": 190.0,
        "personal_data_consent": True,
        "items": [
            {
                "product_id": product.id,
                "sku": product.sku,
                "name": product.name,
                "quantity": 2,  # Меньше минимума 5!
                "unit_price": 95.0,
            }
        ],
    }

    res = client.post("/api/orders", json=payload, headers=_auth_header(wholesale_token))
    assert res.status_code == 400
    assert "Минимальная оптовая партия" in res.json()["detail"]


def test_hidden_product_cannot_be_ordered(client, sample_products):
    """Скрытый товар (is_hidden=True) нельзя оформить в заказ."""
    hidden = sample_products["hidden"]
    payload = {
        "role": "retail",
        "recipient": {"full_name": "Тест Клиент", "phone": "+375291234567"},
        "delivery": {"method": "pickup"},
        "products_total_byn": 50.0,
        "personal_data_consent": True,
        "items": [
            {
                "product_id": hidden.id,
                "sku": hidden.sku,
                "name": hidden.name,
                "quantity": 1,
                "unit_price": 50.0,
            }
        ],
    }
    res = client.post("/api/orders", json=payload)
    assert res.status_code == 400


def test_admin_endpoints_reject_non_admin_and_invalid_status(client, sample_products, users_and_tokens):
    """Проверка RBAC (403 для не-админа) и валидации Pydantic extra='forbid' / недопустимого статуса."""
    _, retail_token = users_and_tokens["retail"]
    _, admin_token = users_and_tokens["admin"]

    # Обычный юзер не может зайти в список заказов админки
    res_forbidden = client.get("/api/admin/orders", headers=_auth_header(retail_token))
    assert res_forbidden.status_code in (401, 403)

    # Админ передаёт выдуманный статус -> 422 Validation Error
    res_bad_status = client.patch(
        "/api/admin/orders/1",
        json={"status": "hacker_status"},
        headers=_auth_header(admin_token),
    )
    assert res_bad_status.status_code == 422


def test_sitemap_and_robots_seo(client, sample_products):
    """Проверяет, что в sitemap.xml попадают только видимые товары, а скрытые исключаются."""
    res_robots = client.get("/robots.txt")
    assert res_robots.status_code == 200
    assert "Disallow: /admin" in res_robots.text

    res_sitemap = client.get("/sitemap.xml")
    assert res_sitemap.status_code == 200
    assert "ST-1001" in res_sitemap.text
    assert "ST-9999" not in res_sitemap.text
