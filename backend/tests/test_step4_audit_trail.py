"""Tests for Step 4 - Agent Commerce Audit Trail.

Verifies that the audit trail demonstrates:
- Every agent action is recorded
- Cart mutations are tracked with version changes
- Approvals are gated and invalidation is visible  
- Failures are recovered gracefully
- Payment is verified
"""

import uuid
from uuid import UUID

from fastapi.testclient import TestClient
from sqlalchemy.orm import Session

from app.models.audit_event import AuditEventType
from app.models.product import Product, ProductCategory
from app.services.audit_service import get_session_audit_events


def _make_product(
    db: Session,
    *,
    name: str = "Test Product",
    price_paise: int = 100000,
) -> Product:
    product = Product(
        sku=f"TST-{uuid.uuid4().hex[:8].upper()}",
        name=name,
        category=ProductCategory.DRESS,
        description="Test product.",
        price_paise=price_paise,
        currency="INR",
        primary_color="navy",
        secondary_colors=[],
        style_tags=["formal"],
        occasion_tags=["wedding"],
        material="cotton",
        stock_quantity=20,
        image_url=None,
        is_active=True,
    )

    db.add(product)
    db.commit()
    db.refresh(product)

    return product


def test_intent_parsed_event_logged(
    client: TestClient,
) -> None:
    """INTENT_PARSED event should be logged when agent runs."""
    response = client.post(
        "/api/v1/agent/run",
        json={
            "prompt": "I need a wedding saree under 15000",
            "create_cart": True,
        },
    )

    assert response.status_code == 200

    result = response.json()

    session_id = result.get("cart", {}).get(
        "session_id"
    )

    assert session_id is not None

    audit = client.get(
        f"/api/v1/merchant/sessions/{session_id}/audit"
    )

    assert audit.status_code == 200

    event_types = [
        event["event_type"]
        for event in audit.json()["events"]
    ]

    assert "INTENT_PARSED" in event_types


def test_plan_created_event_logged(
    client: TestClient,
) -> None:
    """PLAN_CREATED event should be logged when agent generates look."""
    response = client.post(
        "/api/v1/agent/run",
        json={
            "prompt": "I need an outfit for a sangeet ceremony under ₹20000",
            "create_cart": True,
        },
    )

    assert response.status_code == 200

    result = response.json()

    session_id = result.get("cart", {}).get(
        "session_id"
    )

    audit = client.get(
        f"/api/v1/merchant/sessions/{session_id}/audit"
    )

    event_types = [
        event["event_type"]
        for event in audit.json()["events"]
    ]

    assert "PLAN_CREATED" in event_types


def test_events_chronological_order(
    client: TestClient,
    db_session: Session,
) -> None:
    """Events should be ordered oldest to newest."""
    response = client.post(
        "/api/v1/agent/run",
        json={
            "prompt": "I need a wedding lehenga under 25000",
            "create_cart": True,
        },
    )

    session_id = response.json().get("cart", {}).get(
        "session_id"
    )

    audit = client.get(
        f"/api/v1/merchant/sessions/{session_id}/audit"
    )

    events = audit.json()["events"]

    # Verify chronological order
    for i in range(1, len(events)):
        prev_time = events[i - 1][
            "created_at"
        ]
        curr_time = events[i]["created_at"]

        assert (
            prev_time <= curr_time
        ), f"Events not in chronological order: {prev_time} > {curr_time}"


def test_reading_audit_events_creates_no_events(
    client: TestClient,
    db_session: Session,
) -> None:
    """Reading audit trail should not create new events."""
    response = client.post(
        "/api/v1/agent/run",
        json={
            "prompt": "I need an ethnic outfit under 18000",
            "create_cart": True,
        },
    )

    session_id = response.json().get("cart", {}).get(
        "session_id"
    )

    # First read
    audit1 = client.get(
        f"/api/v1/merchant/sessions/{session_id}/audit"
    )

    count1 = audit1.json()["total"]

    # Second read
    audit2 = client.get(
        f"/api/v1/merchant/sessions/{session_id}/audit"
    )

    count2 = audit2.json()["total"]

    assert (
        count1 == count2
    ), "Reading audit trail created new events"


def test_cross_sell_accepted_metadata(
    client: TestClient,
    db_session: Session,
) -> None:
    """Cross-sell acceptance should log value changes."""
    # Create session and cart
    response = client.post(
        "/api/v1/agent/run",
        json={
            "prompt": "I need a wedding saree under 10000",
            "create_cart": True,
        },
    )

    result = response.json()

    session_id = result["cart"]["session_id"]
    cart_id = result["cart"]["cart_id"]

    initial_total = result["cart"][
        "total_paise"
    ]

    # Get a product to add as cross-sell
    products = client.get(
        "/api/v1/products?limit=1"
    )

    if products.json()["data"]:
        product_id = products.json()[
            "data"
        ][0]["id"]

        # Add cross-sell product
        client.post(
            f"/api/v1/carts/{cart_id}/items",
            json={
                "product_id": product_id,
                "quantity": 1,
                "source": "cross_sell",
            },
        )

        # Check audit trail
        audit = client.get(
            f"/api/v1/merchant/sessions/{session_id}/audit"
        )

        events = audit.json()["events"]

        cross_sell_event = next(
            (
                e
                for e in events
                if e["event_type"]
                == "CROSS_SELL_ACCEPTED"
            ),
            None,
        )

        if cross_sell_event:
            metadata = cross_sell_event[
                "metadata_json"
            ]

            # Verify metadata contains value changes
            assert "old_total_paise" in metadata
            assert "new_total_paise" in metadata
            assert (
                "added_value_paise"
                in metadata
            )


def test_approval_invalidated_when_cart_changes(
    client: TestClient,
    db_session: Session,
) -> None:
    """Approval should be invalidated and logged when cart changes."""
    # Create session
    session = client.post(
        "/api/v1/sessions",
        json={
            "budget_paise": 500000,
            "occasion": "wedding",
        },
    )

    session_id = session.json()["id"]

    # Create products
    product1 = _make_product(
        db_session,
        name="Product 1",
        price_paise=100000,
    )

    product2 = _make_product(
        db_session,
        name="Product 2",
        price_paise=150000,
    )

    # Create cart
    cart = client.post(
        f"/api/v1/sessions/{session_id}/cart"
    )

    cart_id = cart.json()["id"]

    # Add product and approve
    client.post(
        f"/api/v1/carts/{cart_id}/items",
        json={
            "product_id": str(product1.id),
            "quantity": 1,
        },
    )

    client.post(
        f"/api/v1/carts/{cart_id}/approve"
    )

    # Add another product (invalidates approval)
    client.post(
        f"/api/v1/carts/{cart_id}/items",
        json={
            "product_id": str(product2.id),
            "quantity": 1,
        },
    )

    # Check audit trail
    audit = client.get(
        f"/api/v1/merchant/sessions/{session_id}/audit"
    )

    event_types = [
        e["event_type"]
        for e in audit.json()["events"]
    ]

    assert "APPROVAL_GRANTED" in event_types
    assert "APPROVAL_INVALIDATED" in event_types


def test_payment_events_no_secrets(
    client: TestClient,
    db_session: Session,
) -> None:
    """Payment events should not expose secrets or sensitive data."""
    response = client.post(
        "/api/v1/agent/run",
        json={
            "prompt": "I need a wedding lehenga under 20000",
            "create_cart": True,
        },
    )

    session_id = response.json()["cart"]["session_id"]
    cart_id = response.json()["cart"]["cart_id"]

    # Approve cart
    client.post(
        f"/api/v1/carts/{cart_id}/approve"
    )

    # Create payment order
    order_response = client.post(
        f"/api/v1/checkout/create-order",
        json={"cart_id": str(cart_id)},
    )

    if order_response.status_code == 200:
        audit = client.get(
            f"/api/v1/merchant/sessions/{session_id}/audit"
        )

        events = audit.json()["events"]

        # Find payment-related events
        payment_events = [
            e
            for e in events
            if "RAZORPAY"
            in e["event_type"]
        ]

        for event in payment_events:
            metadata = event[
                "metadata_json"
            ]

            # Verify no secrets are exposed
            assert (
                "razorpay_secret"
                not in str(metadata).lower()
            )
            assert (
                "signature" not in metadata
                or isinstance(
                    metadata.get(
                        "signature"
                    ),
                    str,
                )
            )


def test_unknown_event_type_handled_gracefully(
    client: TestClient,
    db_session: Session,
) -> None:
    """Unknown event types should not break audit retrieval."""
    from app.models.shopping_session import (
        ShoppingSession,
        SessionStatus,
    )
    from app.services.audit_service import (
        log_event,
    )
    from app.models.audit_event import (
        AuditActorType,
    )

    # Create a session
    session = ShoppingSession(
        raw_user_prompt="test",
        budget_paise=100000,
        occasion="test",
        status=SessionStatus.CREATED,
    )

    db_session.add(session)
    db_session.commit()
    db_session.refresh(session)

    # Log an event with unknown type
    # This tests serialization robustness
    log_event(
        db_session,
        session_id=session.id,
        event_type=AuditEventType.SESSION_CREATED,
        actor_type=AuditActorType.USER,
        message="Test event",
        metadata={
            "unknown_nested_type": object(),
        },
        commit=False,
    )

    db_session.commit()

    # Retrieve audit trail - should not crash
    audit = client.get(
        f"/api/v1/merchant/sessions/{session.id}/audit"
    )

    assert (
        audit.status_code == 200
    ), "Audit retrieval failed with unknown metadata type"


def test_cart_version_tracked_in_events(
    client: TestClient,
    db_session: Session,
) -> None:
    """Cart version should be tracked in audit events."""
    response = client.post(
        "/api/v1/agent/run",
        json={
            "prompt": "I need a wedding outfit under 30000",
            "create_cart": True,
        },
    )

    session_id = response.json()["cart"]["session_id"]

    audit = client.get(
        f"/api/v1/merchant/sessions/{session_id}/audit"
    )

    events = audit.json()["events"]

    # Find events with cart_version in metadata
    versioned_events = [
        e
        for e in events
        if "cart_version"
        in e.get("metadata_json", {})
    ]

    # Should have at least CART_CREATED and some product events
    assert len(versioned_events) > 0


def test_session_scoping_isolated(
    client: TestClient,
    db_session: Session,
) -> None:
    """Audit events should be scoped to session - no leakage between sessions."""
    # Create first session
    response1 = client.post(
        "/api/v1/agent/run",
        json={
            "prompt": "I need a wedding saree",
            "create_cart": True,
        },
    )

    session1_id = response1.json()["cart"][
        "session_id"
    ]

    # Create second session
    response2 = client.post(
        "/api/v1/agent/run",
        json={
            "prompt": "I need a formal suit",
            "create_cart": True,
        },
    )

    session2_id = response2.json()["cart"][
        "session_id"
    ]

    # Get audit for session 1
    audit1 = client.get(
        f"/api/v1/merchant/sessions/{session1_id}/audit"
    )

    events1 = audit1.json()["events"]

    # Verify all events belong to session 1
    for event in events1:
        assert (
            event["session_id"] == session1_id
        ), f"Event from wrong session: {event['session_id']}"

    # Verify session 2 doesn't appear in session 1 events
    for event in events1:
        assert (
            event["session_id"] != session2_id
        )
