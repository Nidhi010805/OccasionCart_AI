from __future__ import annotations

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.product import Product, ProductCategory


def search_catalog_products(
    db: Session,
    *,
    category: str,
    max_price_paise: int,
    occasion: str | None = None,
    styles: list[str] | None = None,
    limit: int = 10,
) -> list[Product]:
    """
    Deterministic catalog search.

    AI never invents products.
    Only active, in-stock products stored in the merchant catalog
    are returned.

    JSON-backed occasion/style tags are filtered safely in Python
    instead of relying on database-specific JSON operators.
    """

    try:
        category_enum = ProductCategory(category)
    except ValueError:
        return []

    statement = (
        select(Product)
        .where(
            Product.category == category_enum,
            Product.is_active.is_(True),
            Product.stock_quantity > 0,
            Product.price_paise <= max_price_paise,
        )
        .order_by(
            Product.price_paise.asc()
        )
    )

    # Fetch more than the final limit because occasion/style
    # filtering happens safely in Python below.
    fetch_limit = max(
        limit * 5,
        25,
    )

    statement = statement.limit(
        fetch_limit
    )

    products = list(
        db.scalars(statement).all()
    )

    # ---------------------------------------------------------
    # Occasion filter
    # ---------------------------------------------------------

    if occasion:
        normalized_occasion = (
            occasion.strip().lower()
        )

        occasion_matches: list[Product] = []

        for product in products:
            product_occasions = {
                str(tag).strip().lower()
                for tag in (
                    product.occasion_tags or []
                )
            }

            if (
                normalized_occasion
                in product_occasions
            ):
                occasion_matches.append(
                    product
                )

        # If exact occasion matches exist, prefer them.
        # Otherwise keep the broader category results so the
        # planner can still return something useful.
        if occasion_matches:
            products = occasion_matches

    # ---------------------------------------------------------
    # Style filter / preference
    # ---------------------------------------------------------

    if styles:
        normalized_styles = {
            style.strip().lower()
            for style in styles
            if style.strip()
        }

        styled_products: list[
            Product
        ] = []

        for product in products:
            product_styles = {
                str(style).strip().lower()
                for style in (
                    product.style_tags or []
                )
            }

            if (
                product_styles
                & normalized_styles
            ):
                styled_products.append(
                    product
                )

        # Prefer matching styles if available.
        # Do not return empty just because no style tag matched.
        if styled_products:
            products = styled_products

    return products[:limit]


def get_product_candidate_payload(
    product: Product,
) -> dict:
    category = product.category

    if hasattr(
        category,
        "value",
    ):
        category = category.value

    return {
        "product_id": product.id,
        "sku": product.sku,
        "name": product.name,
        "category": str(category),
        "price_paise": (
            product.price_paise
        ),
        "primary_color": (
            product.primary_color
        ),
        "style_tags": (
            product.style_tags or []
        ),
        "occasion_tags": (
            product.occasion_tags or []
        ),
        "image_url": (
            product.image_url
        ),
    }