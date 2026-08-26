from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.models.audit_event import (
    AuditEvent,
    AuditEventType,
)
from app.models.cart import Cart, CartItem
from app.models.order import Order, OrderStatus
from app.models.product import Product
from app.models.shopping_session import ShoppingSession


def _count_audit_events(
    db: Session,
    event_type: AuditEventType,
) -> int:
    return (
        db.scalar(
            select(func.count(AuditEvent.id)).where(
                AuditEvent.event_type == event_type
            )
        )
        or 0
    )


def get_merchant_analytics(
    db: Session,
    *,
    recent_limit: int = 10,
) -> dict:
    total_sessions = (
        db.scalar(
            select(func.count(ShoppingSession.id))
        )
        or 0
    )

    total_carts = (
        db.scalar(
            select(func.count(Cart.id))
        )
        or 0
    )

    total_orders = (
        db.scalar(
            select(func.count(Order.id))
        )
        or 0
    )

    paid_orders = (
        db.scalar(
            select(func.count(Order.id)).where(
                Order.status == OrderStatus.PAID
            )
        )
        or 0
    )

    total_revenue_paise = (
        db.scalar(
            select(
                func.coalesce(
                    func.sum(Order.amount_paise),
                    0,
                )
            ).where(
                Order.status == OrderStatus.PAID
            )
        )
        or 0
    )

    if paid_orders:
        average_order_value_paise = (
            total_revenue_paise // paid_orders
        )
    else:
        average_order_value_paise = 0

    if total_orders:
        checkout_conversion_rate = round(
            (paid_orders / total_orders) * 100,
            2,
        )
    else:
        checkout_conversion_rate = 0.0

    checkout_blocked_count = _count_audit_events(
        db,
        AuditEventType.CHECKOUT_BLOCKED,
    )

    recovery_required_count = _count_audit_events(
        db,
        AuditEventType.RECOVERY_REQUIRED,
    )

    payment_failed_count = _count_audit_events(
        db,
        AuditEventType.PAYMENT_FAILED,
    )

    recent_order_rows = list(
        db.scalars(
            select(Order)
            .order_by(Order.created_at.desc())
            .limit(recent_limit)
        ).all()
    )

    recent_orders = [
        {
            "order_id": order.id,
            "session_id": order.session_id,
            "cart_id": order.cart_id,
            "amount_paise": order.amount_paise,
            "currency": order.currency,
            "status": (
                order.status.value
                if hasattr(order.status, "value")
                else str(order.status)
            ),
            "razorpay_order_id": order.razorpay_order_id,
            "razorpay_payment_id": order.razorpay_payment_id,
            "created_at": order.created_at,
            "paid_at": order.paid_at,
        }
        for order in recent_order_rows
    ]

    recent_session_rows = list(
        db.scalars(
            select(ShoppingSession)
            .order_by(
                ShoppingSession.created_at.desc()
            )
            .limit(recent_limit)
        ).all()
    )

    recent_sessions = [
        {
            "session_id": session.id,
            "occasion": session.occasion,
            "budget_paise": session.budget_paise,
            "status": (
                session.status.value
                if hasattr(session.status, "value")
                else str(session.status)
            ),
            "created_at": session.created_at,
        }
        for session in recent_session_rows
    ]

    category_statement = (
        select(
            Product.category,
            func.sum(CartItem.quantity).label(
                "quantity"
            ),
            func.sum(
                CartItem.quantity
                * CartItem.unit_price_paise
            ).label("revenue_paise"),
        )
        .join(
            Product,
            Product.id == CartItem.product_id,
        )
        .join(
            Cart,
            Cart.id == CartItem.cart_id,
        )
        .join(
            Order,
            Order.cart_id == Cart.id,
        )
        .where(
            Order.status == OrderStatus.PAID
        )
        .group_by(Product.category)
        .order_by(
            func.sum(CartItem.quantity).desc()
        )
    )

    category_rows = db.execute(
        category_statement
    ).all()

    category_performance = []

    for row in category_rows:
        category = row.category

        if hasattr(category, "value"):
            category = category.value

        category_performance.append(
            {
                "category": str(category),
                "quantity": int(
                    row.quantity or 0
                ),
                "revenue_paise": int(
                    row.revenue_paise or 0
                ),
            }
        )

    return {
        "overview": {
            "total_sessions": total_sessions,
            "total_carts": total_carts,
            "total_orders": total_orders,
            "paid_orders": paid_orders,
            "total_revenue_paise": total_revenue_paise,
            "average_order_value_paise": (
                average_order_value_paise
            ),
            "checkout_conversion_rate": (
                checkout_conversion_rate
            ),
            "checkout_blocked_count": (
                checkout_blocked_count
            ),
            "recovery_required_count": (
                recovery_required_count
            ),
            "payment_failed_count": (
                payment_failed_count
            ),
        },
        "recent_orders": recent_orders,
        "recent_sessions": recent_sessions,
        "category_performance": category_performance,
    }