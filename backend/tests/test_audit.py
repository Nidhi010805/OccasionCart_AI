"""Tests for the commerce audit trail."""

import uuid

from fastapi.testclient import TestClient
from sqlalchemy.orm import Session

from app.models.product import Product, ProductCategory
from app.models.shopping_session import ShoppingSession


def _make_product(
    db: Session,
    *,
    price_paise: int = 100000,
) -> Product:
    product = Product(
        sku=f"AUD-{uuid.uuid4().hex[:8].upper()}",
        name="Audit Test Product",
        category=ProductCategory.JEWELLERY,
        description="Audit test product.",
        price_paise=price_paise,
        currency="INR",
        primary_color="gold",
        secondary_colors=[],
        style_tags=["royal"],
        occasion_tags=["wedding"],
        material="test",
        stock_quantity=10,
        image_url=None,
        is_active=True,
    )

    db.add(product)
    db.commit()
    db.refresh(product)

    return product


def test_session_creation_is_audited(
    client: TestClient,
) -> None:
    response = client.post(
        "/api/v1/sessions",
        json={
            "budget_paise": 1000000,
            "occasion": "wedding",
        },
    )

    assert response.status_code == 201

    session_id = response.json()["id"]

    audit = client.get(
        f"/api/v1/merchant/sessions/{session_id}/audit"
    )

    assert audit.status_code == 200

    events = audit.json()["events"]

    assert len(events) >= 1

    assert (
        events[0]["event_type"]
        == "SESSION_CREATED"
    )


def test_cart_actions_are_audited(
    client: TestClient,
    db_session: Session,
) -> None:
    session_response = client.post(
        "/api/v1/sessions",
        json={
            "budget_paise": 1000000,
            "occasion": "wedding",
        },
    )

    session_id = session_response.json()["id"]

    product = _make_product(
        db_session,
        price_paise=200000,
    )

    cart_response = client.post(
        f"/api/v1/sessions/{session_id}/cart"
    )

    cart_id = cart_response.json()["id"]

    client.post(
        f"/api/v1/carts/{cart_id}/items",
        json={
            "product_id": str(product.id),
            "quantity": 1,
        },
    )

    audit = client.get(
        f"/api/v1/merchant/sessions/{session_id}/audit"
    )

    assert audit.status_code == 200

    event_types = [
        event["event_type"]
        for event in audit.json()["events"]
    ]

    assert "SESSION_CREATED" in event_types
    assert "CART_CREATED" in event_types
    assert "PRODUCT_ADDED" in event_types


def test_approval_is_audited(
    client: TestClient,
    db_session: Session,
) -> None:
    session_response = client.post(
        "/api/v1/sessions",
        json={
            "budget_paise": 1000000,
        },
    )

    session_id = session_response.json()["id"]

    product = _make_product(
        db_session,
        price_paise=150000,
    )

    cart_response = client.post(
        f"/api/v1/sessions/{session_id}/cart"
    )

    cart_id = cart_response.json()["id"]

    client.post(
        f"/api/v1/carts/{cart_id}/items",
        json={
            "product_id": str(product.id),
            "quantity": 1,
        },
    )

    approval = client.post(
        f"/api/v1/carts/{cart_id}/approve"
    )

    assert approval.status_code == 201

    audit = client.get(
        f"/api/v1/merchant/sessions/{session_id}/audit"
    )

    event_types = [
        event["event_type"]
        for event in audit.json()["events"]
    ]

    assert "APPROVAL_GRANTED" in event_types


def test_cart_change_invalidates_approval_and_logs_it(
    client: TestClient,
    db_session: Session,
) -> None:
    session_response = client.post(
        "/api/v1/sessions",
        json={
            "budget_paise": 1000000,
        },
    )

    session_id = session_response.json()["id"]

    product_one = _make_product(
        db_session,
        price_paise=100000,
    )

    product_two = _make_product(
        db_session,
        price_paise=100000,
    )

    cart_response = client.post(
        f"/api/v1/sessions/{session_id}/cart"
    )

    cart_id = cart_response.json()["id"]

    client.post(
        f"/api/v1/carts/{cart_id}/items",
        json={
            "product_id": str(product_one.id),
            "quantity": 1,
        },
    )

    client.post(
        f"/api/v1/carts/{cart_id}/approve"
    )

    client.post(
        f"/api/v1/carts/{cart_id}/items",
        json={
            "product_id": str(product_two.id),
            "quantity": 1,
        },
    )

    audit = client.get(
        f"/api/v1/merchant/sessions/{session_id}/audit"
    )

    event_types = [
        event["event_type"]
        for event in audit.json()["events"]
    ]

    assert "APPROVAL_GRANTED" in event_types
    assert "APPROVAL_INVALIDATED" in event_types
    assert "PRODUCT_ADDED" in event_types