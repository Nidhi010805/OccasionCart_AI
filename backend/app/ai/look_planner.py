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



CROSS_SELL_CATEGORIES = (
    "JEWELLERY",
    "FOOTWEAR",
    "CLUTCH",
    "ACCESSORY",
    "MAKEUP",
)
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


def _format_inr(paise: int) -> str:
    return f"₹{paise // 100:,}"


def build_recommendation_reason(
    *,
    product,
    category: str,
    intent: ShoppingIntent,
    category_budget_paise: int,
    alternative: bool = False,
    selected_price_paise: int | None = None,
) -> str:
    normalized_category = category.lower()
    priority_categories = {
        str(item)
        for item in intent.priority_categories
    }
    low_priority_categories = {
        str(item)
        for item in intent.low_priority_categories
    }
    product_styles = {
        str(style).strip().lower()
        for style in (product.style_tags or [])
    }
    product_occasions = {
        str(occasion).strip().lower()
        for occasion in (product.occasion_tags or [])
    }
    preferred_styles = {
        style.strip().lower()
        for style in intent.style_preferences
        if style.strip()
    }

    if alternative:
        if (
            selected_price_paise is not None
            and product.price_paise < selected_price_paise
        ):
            return (
                f"Lower-cost {normalized_category} alternative at "
                f"{_format_inr(product.price_paise)}, within its "
                f"{_format_inr(category_budget_paise)} allocation."
            )

        if category in priority_categories:
            return (
                f"Another {normalized_category} option within your "
                f"priority allocation of {_format_inr(category_budget_paise)}."
            )

        if intent.occasion and intent.occasion.lower() in product_occasions:
            return (
                f"Alternative {normalized_category} option tagged for your "
                f"{intent.occasion} occasion."
            )

        return (
            f"Alternative {normalized_category} option within its "
            f"{_format_inr(category_budget_paise)} allocation."
        )

    if category in priority_categories:
        return (
            f"Prioritized {normalized_category} for your"
            f" {intent.occasion or 'look'}; it stays within the"
            f" {_format_inr(category_budget_paise)} allocation."
        )

    if category in low_priority_categories:
        return (
            f"Keeps {normalized_category} economical at"
            f" {_format_inr(product.price_paise)}, preserving budget"
            f" within its {_format_inr(category_budget_paise)} allocation."
        )

    if (
        intent.existing_outfit_color
        and product.primary_color
        and intent.existing_outfit_color.lower()
        == product.primary_color.lower()
    ):
        outfit = intent.existing_outfit_type or "outfit"
        return (
            f"Matches your {intent.existing_outfit_color} {outfit}"
            f" while staying within the planned allocation."
        )

    matched_styles = preferred_styles & product_styles

    if matched_styles:
        style = sorted(matched_styles)[0]
        return (
            f"Matches your {style} preference for the"
            f" {intent.occasion or 'occasion'} look."
        )

    if intent.occasion and intent.occasion.lower() in product_occasions:
        return (
            f"Fits your {intent.occasion} brief at"
            f" {_format_inr(product.price_paise)}."
        )

    return (
        f"Selected {normalized_category} from the active catalog within"
        f" the planned {_format_inr(category_budget_paise)} allocation."
    )


def build_cross_sell_reason(
    *,
    product,
    intent: ShoppingIntent,
    remaining_paise: int,
) -> str:
    category = str(product.category)
    if hasattr(product.category, "value"):
        category = product.category.value

    return (
        f"Adds a {category.lower()} accent to your "
        f"{intent.occasion or 'look'} while staying within your "
        f"{_format_inr(remaining_paise)} remaining budget."
    )


def build_cross_sell_suggestions(
    db: Session,
    *,
    intent: ShoppingIntent,
    selected_products: list,
    current_total_paise: int,
    limit: int = 3,
) -> list[PlannedProduct]:
    if intent.budget_paise is None:
        return []

    remaining_paise = intent.budget_paise - current_total_paise
    if remaining_paise <= 0:
        return []

    selected_ids = {product.id for product in selected_products}
    selected_categories = {
        product.category.value
        if hasattr(product.category, "value")
        else str(product.category)
        for product in selected_products
    }
    suggestions: list[PlannedProduct] = []
    offered_ids = set(selected_ids)

    for category in CROSS_SELL_CATEGORIES:
        if category in selected_categories:
            continue

        candidates = search_catalog_products(
            db,
            category=category,
            max_price_paise=remaining_paise,
            occasion=intent.occasion,
            styles=intent.style_preferences,
            limit=5,
        )
        candidate = next(
            (
                product
                for product in candidates
                if product.id not in offered_ids
            ),
            None,
        )
        if candidate is None:
            continue

        suggestions.append(
            _planned_product_from_product(
                candidate,
                reason=build_cross_sell_reason(
                    product=candidate,
                    intent=intent,
                    remaining_paise=remaining_paise,
                ),
            )
        )
        offered_ids.add(candidate.id)

        if len(suggestions) >= limit:
            break

    return suggestions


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

    selected_catalog_products = []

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
            build_recommendation_reason(
                product=selected,
                category=category,
                intent=intent,
                category_budget_paise=allocation,
            )
        )

        selected_products.append(
            _planned_product_from_product(
                selected,
                reason=selected_reason,
            )
        )

        selected_catalog_products.append(selected)

        total_paise += (
            selected.price_paise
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
                    reason=build_recommendation_reason(
                        product=alternative,
                        category=category,
                        intent=intent,
                        category_budget_paise=allocation,
                        alternative=True,
                        selected_price_paise=selected.price_paise,
                    ),
                )
            )

    remaining = (
        intent.budget_paise
        - total_paise
    )

    cross_sell_suggestions = build_cross_sell_suggestions(
        db,
        intent=intent,
        selected_products=selected_catalog_products,
        current_total_paise=total_paise,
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
        cross_sell_suggestions=cross_sell_suggestions,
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
            "We prioritized "
            + (
                ", ".join(
                    category.lower()
                    for category in intent.priority_categories
                )
                or "the requested categories"
            )
            + " and kept the full selection within your "
            + _format_inr(intent.budget_paise)
            + " budget."
        ),
    )