from __future__ import annotations

from sqlalchemy.orm import Session

from app.ai.schemas import (
    AgentCartItemRead,
    AgentCartRead,
    CompleteLookPlan,
    ShoppingIntent,
)
from app.schemas.shopping_session import (
    ShoppingSessionCreate,
)
from app.services.cart_service import (
    add_product,
    create_cart,
    get_cart_by_id,
)
from app.services.session_service import (
    create_session,
    get_session_by_id,
)


class AgentCartBuildError(Exception):
    pass


def cart_to_agent_schema(
    db: Session,
    cart,
) -> AgentCartRead:
    shopping_session = get_session_by_id(
        db,
        cart.session_id,
    )

    if shopping_session is None:
        raise AgentCartBuildError(
            "Shopping session not found."
        )

    items: list[AgentCartItemRead] = []

    for item in cart.items:
        product = item.product

        if product is None:
            continue

        category = product.category

        if hasattr(category, "value"):
            category = category.value

        items.append(
            AgentCartItemRead(
                product_id=product.id,
                sku=product.sku,
                name=product.name,
                category=str(category),
                quantity=item.quantity,
                unit_price_paise=(
                    item.unit_price_paise
                ),
                line_total_paise=(
                    item.unit_price_paise
                    * item.quantity
                ),
                primary_color=(
                    product.primary_color
                ),
                image_url=product.image_url,
            )
        )

    remaining = (
        shopping_session.budget_paise
        - cart.total_paise
    )

    return AgentCartRead(
        session_id=shopping_session.id,
        cart_id=cart.id,
        cart_version=cart.version,
        total_paise=cart.total_paise,
        budget_paise=(
            shopping_session.budget_paise
        ),
        remaining_paise=remaining,
        within_budget=remaining >= 0,
        items=items,
    )


def create_session_and_cart_from_plan(
    db: Session,
    *,
    raw_prompt: str,
    intent: ShoppingIntent,
    plan: CompleteLookPlan,
) -> AgentCartRead:
    if intent.budget_paise is None:
        raise AgentCartBuildError(
            "Budget is required to create a cart."
        )

    session = create_session(
        db,
        ShoppingSessionCreate(
            raw_user_prompt=raw_prompt,
            budget_paise=intent.budget_paise,
            occasion=intent.occasion,
            event_time=intent.event_time,
            style_preferences=(
                intent.style_preferences
            ),
            priority_categories=[
                str(category)
                for category
                in intent.priority_categories
            ],
            existing_outfit_type=(
                intent.existing_outfit_type
            ),
            existing_outfit_color=(
                intent.existing_outfit_color
            ),
            outfit_image_url=None,
        ),
    )

    cart = create_cart(
        db,
        session.id,
    )

    for planned_product in plan.products:
        cart = add_product(
            db=db,
            cart_id=cart.id,
            product_id=(
                planned_product.product_id
            ),
            quantity=planned_product.quantity,
        )

    cart = get_cart_by_id(
        db,
        cart.id,
    )

    if cart is None:
        raise AgentCartBuildError(
            "Unable to load generated cart."
        )

    return cart_to_agent_schema(
        db,
        cart,
    )