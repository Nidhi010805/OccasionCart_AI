from __future__ import annotations

from sqlalchemy.orm import Session

from app.ai.catalog_tools import (
    get_product_candidate_payload,
    search_catalog_products,
)
from app.ai.schemas import (
    CategoryBudget,
    CompleteLookPlan,
    PlannedProduct,
    ShoppingIntent,
)


DEFAULT_CATEGORY_SHARES = {
    "JEWELLERY": 0.40,
    "FOOTWEAR": 0.20,
    "CLUTCH": 0.15,
    "MAKEUP": 0.15,
    "ACCESSORY": 0.10,
}

ALTERNATIVES_PER_CATEGORY = 3


def allocate_category_budgets(
    intent: ShoppingIntent,
) -> dict[str, int]:
    budget = intent.budget_paise

    if budget is None:
        raise ValueError(
            "Budget is required for look planning."
        )

    categories = (
        intent.requested_categories
        or [
            "JEWELLERY",
            "FOOTWEAR",
            "CLUTCH",
        ]
    )

    categories = [
        str(category)
        for category in categories
    ]

    weights: dict[str, float] = {}

    for category in categories:
        weights[category] = (
            DEFAULT_CATEGORY_SHARES.get(
                category,
                0.20,
            )
        )

    for category in intent.priority_categories:
        category = str(category)

        if category in weights:
            weights[category] *= 1.50

    for category in intent.low_priority_categories:
        category = str(category)

        if category in weights:
            weights[category] *= 0.60

    total_weight = sum(
        weights.values()
    )

    if total_weight <= 0:
        equal_share = (
            budget // len(categories)
        )

        return {
            category: equal_share
            for category in categories
        }

    allocations: dict[str, int] = {}

    running_total = 0

    for index, category in enumerate(
        categories
    ):
        if index == len(categories) - 1:
            allocation = (
                budget - running_total
            )
        else:
            allocation = int(
                budget
                * (
                    weights[category]
                    / total_weight
                )
            )

        allocations[category] = max(
            allocation,
            0,
        )

        running_total += allocation

    return allocations


def _product_score(
    product,
    *,
    preferred_styles: list[str],
) -> tuple[int, int]:
    preferred = {
        style.strip().lower()
        for style in preferred_styles
        if style.strip()
    }

    product_styles = {
        str(style).strip().lower()
        for style in (
            product.style_tags or []
        )
    }

    style_score = len(
        product_styles & preferred
    )

    return (
        style_score,
        -product.price_paise,
    )


def _rank_candidates(
    products,
    *,
    preferred_styles: list[str],
):
    return sorted(
        products,
        key=lambda product: _product_score(
            product,
            preferred_styles=preferred_styles,
        ),
        reverse=True,
    )


def _planned_product_from_product(
    product,
    *,
    reason: str,
) -> PlannedProduct:
    payload = (
        get_product_candidate_payload(
            product
        )
    )

    return PlannedProduct(
        product_id=payload[
            "product_id"
        ],
        sku=payload["sku"],
        name=payload["name"],
        category=payload[
            "category"
        ],
        price_paise=payload[
            "price_paise"
        ],
        quantity=1,
        primary_color=payload[
            "primary_color"
        ],
        image_url=payload[
            "image_url"
        ],
        reason=reason,
    )


def _build_selected_reason(
    *,
    category: str,
    intent: ShoppingIntent,
) -> str:
    reason_parts: list[str] = []

    if intent.occasion:
        reason_parts.append(
            f"fits the {intent.occasion} occasion"
        )

    if intent.style_preferences:
        reason_parts.append(
            "matches preferred style"
        )

    priority_categories = {
        str(item)
        for item in intent.priority_categories
    }

    low_priority_categories = {
        str(item)
        for item in intent.low_priority_categories
    }

    if category in priority_categories:
        reason_parts.append(
            "priority category"
        )

    if category in low_priority_categories:
        reason_parts.append(
            "kept budget-conscious"
        )

    return (
        ", ".join(reason_parts)
        or "selected from the merchant catalog"
    )


def _build_alternative_reason(
    *,
    category: str,
    intent: ShoppingIntent,
) -> str:
    reason_parts = [
        "alternative catalog option",
    ]

    if intent.occasion:
        reason_parts.append(
            f"suitable for {intent.occasion}"
        )

    if intent.style_preferences:
        reason_parts.append(
            "aligned with preferred styles"
        )

    priority_categories = {
        str(item)
        for item in intent.priority_categories
    }

    if category in priority_categories:
        reason_parts.append(
            "within a priority category"
        )

    return ", ".join(
        reason_parts
    )


def build_complete_look(
    db: Session,
    intent: ShoppingIntent,
) -> CompleteLookPlan:
    if intent.budget_paise is None:
        raise ValueError(
            "Budget is required to build a complete look."
        )

    allocations = (
        allocate_category_budgets(
            intent
        )
    )

    selected_products: list[
        PlannedProduct
    ] = []

    alternative_products: list[
        PlannedProduct
    ] = []

    total_paise = 0

    for category, allocation in (
        allocations.items()
    ):
        candidates = (
            search_catalog_products(
                db,
                category=category,
                max_price_paise=allocation,
                occasion=intent.occasion,
                styles=(
                    intent.style_preferences
                ),
                # More than we need because we will
                # rank and split selected vs alternatives.
                limit=12,
            )
        )

        if not candidates:
            continue

        ranked_candidates = (
            _rank_candidates(
                candidates,
                preferred_styles=(
                    intent.style_preferences
                ),
            )
        )

        selected = (
            ranked_candidates[0]
        )

        selected_reason = (
            _build_selected_reason(
                category=category,
                intent=intent,
            )
        )

        selected_products.append(
            _planned_product_from_product(
                selected,
                reason=selected_reason,
            )
        )

        total_paise += (
            selected.price_paise
        )

        alternative_reason = (
            _build_alternative_reason(
                category=category,
                intent=intent,
            )
        )

        alternatives_for_category = (
            ranked_candidates[
                1 : 1
                + ALTERNATIVES_PER_CATEGORY
            ]
        )

        for alternative in (
            alternatives_for_category
        ):
            alternative_products.append(
                _planned_product_from_product(
                    alternative,
                    reason=alternative_reason,
                )
            )

    remaining = (
        intent.budget_paise
        - total_paise
    )

    category_budgets = [
        CategoryBudget(
            category=category,
            allocated_budget_paise=amount,
        )
        for category, amount in (
            allocations.items()
        )
    ]

    return CompleteLookPlan(
        products=selected_products,
        alternatives=(
            alternative_products
        ),
        category_budgets=(
            category_budgets
        ),
        total_paise=total_paise,
        budget_paise=(
            intent.budget_paise
        ),
        remaining_paise=remaining,
        within_budget=(
            total_paise
            <= intent.budget_paise
        ),
        explanation=(
            "This look was built only from active, "
            "in-stock merchant catalog products. "
            "One primary product was selected per "
            "category for the active cart, while "
            "additional catalog alternatives were "
            "kept as shopper-visible suggestions. "
            "Priority categories received a larger "
            "share of the budget, while low-priority "
            "categories were kept more economical."
        ),
    )