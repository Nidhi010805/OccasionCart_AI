"""Product catalog business logic.

Routers stay thin and call into this module. This is also the layer that
future AI tool-calling (LangGraph, agents, etc.) will call directly, so
`search_products()` is written to be safely callable with keyword arguments
only — no request/response objects leak in here.
"""

from uuid import UUID

from sqlalchemy import UUID, Text, func, or_, select
from sqlalchemy.orm import Session

from app.models.product import Product, ProductCategory


def get_product_by_id(db: Session, product_id: uuid.UUID) -> Product | None:
    """Return a single product by primary key, or None if not found."""
    return db.get(Product, product_id)


def get_product_by_sku(db: Session, sku: str) -> Product | None:
    """Return a single product by SKU, or None if not found."""
    stmt = select(Product).where(Product.sku == sku)
    return db.execute(stmt).scalar_one_or_none()


def list_products(
    db: Session,
    limit: int = 20,
    offset: int = 0,
) -> tuple[list[Product], int]:
    """Return a plain paginated list of products (no filters).

    Returns a (items, total_count) tuple.
    """
    return search_products(
        db=db,
        limit=limit,
        offset=offset,
    )


def find_recovery_candidates(
    db: Session,
    *,
    original_product: Product,
    exclude_product_id: UUID,
    max_price_paise: int | None = None,
    limit: int = 5,
) -> list[Product]:
    """Find deterministic replacement candidates.

    Phase 9 intentionally does not use AI.
    Candidates come only from the real merchant catalog.
    """

    conditions = [
        Product.id != exclude_product_id,
        Product.category == original_product.category,
        Product.is_active.is_(True),
        Product.stock_quantity > 0,
    ]

    if max_price_paise is not None:
        conditions.append(
            Product.price_paise <= max_price_paise
        )

    statement = (
        select(Product)
        .where(*conditions)
        .order_by(Product.price_paise.asc())
        .limit(limit)
    )

    return list(db.scalars(statement).all())
def search_products(
    db: Session,
    category: ProductCategory | None = None,
    min_price_paise: int | None = None,
    max_price_paise: int | None = None,
    primary_color: str | None = None,
    occasion: str | None = None,
    style: str | None = None,
    material: str | None = None,
    in_stock: bool | None = None,
    is_active: bool | None = None,
    query: str | None = None,
    limit: int = 20,
    offset: int = 0,
) -> tuple[list[Product], int]:
    """Search the product catalog with deterministic, composable filters.

    This function never invents products — it only returns rows that exist
    in the `products` table. Safe to call directly from future AI tools.

    Returns a (items, total_count) tuple.
    """
    stmt = select(Product)
    conditions = []

    if category is not None:
        conditions.append(Product.category == category)

    if min_price_paise is not None:
        conditions.append(Product.price_paise >= min_price_paise)

    if max_price_paise is not None:
        conditions.append(Product.price_paise <= max_price_paise)

    if primary_color is not None:
        conditions.append(func.lower(Product.primary_color) == primary_color.lower())

    if occasion is not None:
        # occasion_tags is a JSON array column; match if the tag is present.
        conditions.append(_json_array_contains(Product.occasion_tags, occasion))

    if style is not None:
        conditions.append(_json_array_contains(Product.style_tags, style))

    if material is not None:
        conditions.append(func.lower(Product.material).contains(material.lower()))

    if in_stock is True:
        conditions.append(Product.stock_quantity > 0)
    elif in_stock is False:
        conditions.append(Product.stock_quantity <= 0)

    if is_active is not None:
        conditions.append(Product.is_active == is_active)

    if query:
        like_pattern = f"%{query.lower()}%"
        conditions.append(
            or_(
                func.lower(Product.name).like(like_pattern),
                func.lower(Product.description).like(like_pattern),
                func.lower(Product.sku).like(like_pattern),
            )
        )

    if conditions:
        stmt = stmt.where(*conditions)

    count_stmt = select(func.count()).select_from(stmt.subquery())
    total = db.execute(count_stmt).scalar_one()

    stmt = stmt.order_by(Product.created_at.desc()).limit(limit).offset(offset)
    items = list(db.execute(stmt).scalars().all())

    return items, total


def _json_array_contains(column, value: str):
    """Build a portable "JSON array contains string" predicate.

    Works across PostgreSQL and SQLite (used in tests) by comparing against
    the JSON-encoded value with LIKE, since both store this column type as
    JSON text under the hood via SQLAlchemy's JSON type.
    """
    needle = f'"{value}"'
    return func.lower(func.cast(column, Text)).contains(needle.lower())