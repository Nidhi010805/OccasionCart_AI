"""Product seeding script.

Seeds a synthetic OccasionCart merchant catalog into PostgreSQL.

Safe to rerun:
- New SKUs are inserted.
- Existing SKUs are not duplicated.
- Existing products with missing image_url are updated.

Usage (from the backend project root):

    python -m scripts.seed_products
"""

from __future__ import annotations

import random
from dataclasses import dataclass, field

from sqlalchemy.orm import Session

from app.core.database import SessionLocal
from app.models.product import Product, ProductCategory


random.seed(42)


STYLE_POOL = [
    "royal",
    "traditional",
    "minimal",
    "modern",
    "elegant",
    "festive",
    "statement",
    "romantic",
    "formal",
    "casual",
    "boho",
    "glam",
    "classic",
]


OCCASION_POOL = [
    "wedding",
    "engagement",
    "reception",
    "sangeet",
    "mehendi",
    "diwali",
    "farewell",
    "college_event",
    "party",
    "date",
    "office_event",
    "festive",
    "formal_event",
]


COLOR_POOL = [
    "gold",
    "rose_gold",
    "silver",
    "pearl",
    "black",
    "beige",
    "champagne",
    "ivory",
    "maroon",
    "emerald",
    "navy",
    "lavender",
    "blush",
    "pink",
    "red",
    "brown",
    "nude",
    "white",
]


CATEGORY_IMAGE_URLS: dict[
    ProductCategory,
    list[str],
] = {
    ProductCategory.JEWELLERY: [
        "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=85",
        "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=85",
        "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=800&q=85",
    ],
    ProductCategory.FOOTWEAR: [
        "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=85",
        "https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&w=800&q=85",
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=85",
    ],
    ProductCategory.CLUTCH: [
        "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=85",
        "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=800&q=85",
        "https://images.unsplash.com/photo-1559563458-527698bf5295?auto=format&fit=crop&w=800&q=85",
    ],
    ProductCategory.MAKEUP: [
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=85",
        "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=85",
        "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=85",
    ],
    ProductCategory.ACCESSORY: [
        "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=800&q=85",
        "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=800&q=85",
        "https://images.unsplash.com/photo-1506193095-80bc749473f2?auto=format&fit=crop&w=800&q=85",
    ],
        ProductCategory.OUTFIT: [
        "https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=800&q=85",
        "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=85",
        "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=85",
    ],
}


@dataclass
class CategorySpec:
    """Everything needed to synthesize products for one category."""

    category: ProductCategory
    sku_prefix: str

    product_types: list[str]

    styles: list[str]
    occasions: list[str]
    materials: list[str]

    price_range_paise: tuple[int, int]

    count: int

    name_template: str = "{color} {type}"

    description_template: str = (
        "A {style} {type} in {color}, "
        "perfect for {occasion} looks."
    )

    zero_stock_count: int = 0
    inactive_count: int = 0

    extra_style_weight: dict[
        str,
        list[str],
    ] = field(default_factory=dict)


CATEGORY_SPECS: list[CategorySpec] = [
    CategorySpec(
        category=ProductCategory.JEWELLERY,
        sku_prefix="JW",
        product_types=[
            "Kundan Necklace",
            "Pearl Earrings",
            "Polki Choker",
            "Oxidised Jhumkas",
            "Minimal Pendant",
            "Statement Earrings",
            "Temple Jewellery Set",
            "Diamond-Style Studs",
            "Bracelet",
            "Maang Tikka",
        ],
        styles=[
            "royal",
            "traditional",
            "minimal",
            "modern",
            "festive",
            "elegant",
            "statement",
        ],
        occasions=[
            "wedding",
            "engagement",
            "reception",
            "sangeet",
            "mehendi",
            "diwali",
            "farewell",
            "party",
            "date",
            "office_event",
            "festive",
        ],
        materials=[
            "kundan",
            "polki",
            "oxidised silver",
            "pearl",
            "cubic zirconia",
            "gold-plated brass",
        ],
        price_range_paise=(
            49900,
            799900,
        ),
        count=40,
        zero_stock_count=2,
        inactive_count=1,
    ),

    CategorySpec(
        category=ProductCategory.FOOTWEAR,
        sku_prefix="FW",
        product_types=[
            "Block Heels",
            "Kitten Heels",
            "Juttis",
            "Embroidered Sandals",
            "Flats",
            "Pumps",
            "Strappy Heels",
            "Kolhapuri Sandals",
        ],
        styles=[
            "traditional",
            "minimal",
            "elegant",
            "festive",
            "modern",
            "formal",
        ],
        occasions=[
            "wedding",
            "reception",
            "sangeet",
            "mehendi",
            "diwali",
            "festive",
            "farewell",
            "party",
            "date",
            "office_event",
            "formal_event",
        ],
        materials=[
            "satin",
            "velvet",
            "leather",
            "embroidered fabric",
            "suede",
        ],
        price_range_paise=(
            69900,
            499900,
        ),
        count=30,
        zero_stock_count=2,
        inactive_count=1,
    ),

    CategorySpec(
        category=ProductCategory.CLUTCH,
        sku_prefix="CL",
        product_types=[
            "Embroidered Clutch",
            "Potli Bag",
            "Metallic Clutch",
            "Box Clutch",
            "Minimal Evening Bag",
            "Beaded Clutch",
        ],
        styles=[
            "royal",
            "traditional",
            "minimal",
            "modern",
            "festive",
            "glam",
        ],
        occasions=[
            "wedding",
            "reception",
            "sangeet",
            "diwali",
            "farewell",
            "party",
            "date",
            "festive",
            "formal_event",
        ],
        materials=[
            "velvet",
            "silk",
            "beaded fabric",
            "metallic finish",
            "brocade",
        ],
        price_range_paise=(
            59900,
            399900,
        ),
        count=25,
        zero_stock_count=1,
        inactive_count=1,
    ),

    CategorySpec(
        category=ProductCategory.MAKEUP,
        sku_prefix="MK",
        product_types=[
            "Lipstick",
            "Compact",
            "Blush",
            "Eyeshadow Palette",
            "Setting Spray",
            "Highlighter",
            "Foundation",
            "Kajal",
            "Mascara",
            "Makeup Combo",
        ],
        styles=[
            "glam",
            "minimal",
            "festive",
            "classic",
            "romantic",
            "modern",
        ],
        occasions=[
            "wedding",
            "reception",
            "party",
            "date",
            "college_event",
            "diwali",
            "festive",
            "office_event",
        ],
        materials=[
            "matte finish",
            "shimmer finish",
            "long-wear formula",
            "dewy finish",
        ],
        price_range_paise=(
            29900,
            349900,
        ),
        count=30,
        zero_stock_count=2,
        inactive_count=1,
        name_template="{color} {type}",
        description_template=(
            "A {style} {type} with a "
            "{color}-toned finish, "
            "great for {occasion}."
        ),
    ),

    CategorySpec(
        category=ProductCategory.ACCESSORY,
        sku_prefix="AC",
        product_types=[
            "Hair Accessory",
            "Hair Pins",
            "Bracelet",
            "Belt",
            "Scarf",
            "Watch-Style Accessory",
            "Brooch",
            "Bindi Set",
            "Hair Band",
        ],
        styles=[
            "boho",
            "minimal",
            "festive",
            "classic",
            "modern",
            "casual",
        ],
        occasions=[
            "wedding",
            "mehendi",
            "diwali",
            "farewell",
            "college_event",
            "party",
            "festive",
        ],
        materials=[
            "metal",
            "fabric",
            "beaded",
            "enamel",
            "resin",
        ],
        price_range_paise=(
            19900,
            299900,
        ),
        count=30,
        zero_stock_count=2,
        inactive_count=1,
    ),

    # ---------------------------------
    # OUTFIT
    # ---------------------------------
    CategorySpec(
        category=ProductCategory.OUTFIT,
        sku_prefix="OF",
        product_types=[
            "Anarkali Suit",
            "Festive Kurta Set",
            "Embroidered Saree",
            "Sharara Set",
            "Indo-Western Set",
            "A-Line Dress",
            "Palazzo Set",
            "Festive Co-ord Set",
            "Silk Saree",
            "Embroidered Lehenga",
        ],
        styles=[
            "royal",
            "traditional",
            "minimal",
            "modern",
            "elegant",
            "festive",
            "glam",
            "classic",
        ],
        occasions=[
            "wedding",
            "engagement",
            "reception",
            "sangeet",
            "mehendi",
            "diwali",
            "festive",
            "farewell",
            "party",
            "date",
            "college_event",
            "formal_event",
        ],
        materials=[
            "silk",
            "georgette",
            "chiffon",
            "cotton blend",
            "brocade",
            "organza",
            "satin",
        ],
        price_range_paise=(
            149900,
            799900,
        ),
        count=35,
        zero_stock_count=2,
        inactive_count=1,
    ),
]

def _random_tags(
    pool: list[str],
    min_count: int = 1,
    max_count: int = 4,
) -> list[str]:
    count = random.randint(
        min_count,
        min(
            max_count,
            len(pool),
        ),
    )

    return sorted(
        random.sample(
            pool,
            count,
        )
    )


def _product_image_url(
    category: ProductCategory,
    index: int,
) -> str | None:
    images = CATEGORY_IMAGE_URLS.get(
        category
    )

    if not images:
        return None

    return images[
        (index - 1)
        % len(images)
    ]


def _build_products(
    spec: CategorySpec,
) -> list[Product]:
    products: list[Product] = []

    zero_stock_left = (
        spec.zero_stock_count
    )

    inactive_left = (
        spec.inactive_count
    )

    for index in range(
        1,
        spec.count + 1,
    ):
        product_type = (
            spec.product_types[
                (index - 1)
                % len(
                    spec.product_types
                )
            ]
        )

        color = random.choice(
            COLOR_POOL
        )

        style_tags = (
            _random_tags(
                spec.styles,
                1,
                min(
                    4,
                    len(spec.styles),
                ),
            )
        )

        occasion_tags = (
            _random_tags(
                spec.occasions,
                1,
                min(
                    4,
                    len(spec.occasions),
                ),
            )
        )

        material = random.choice(
            spec.materials
        )

        (
            min_price,
            max_price,
        ) = (
            spec.price_range_paise
        )

        price_paise = (
            random.randint(
                min_price // 100,
                max_price // 100,
            )
            * 100
        )

        stock_quantity = (
            random.randint(
                3,
                25,
            )
        )

        if zero_stock_left > 0:
            stock_quantity = 0

            zero_stock_left -= 1

        is_active = True

        if inactive_left > 0:
            is_active = False

            inactive_left -= 1

        sku = (
            f"{spec.sku_prefix}"
            f"{index:03d}"
        )

        readable_color = (
            color.replace(
                "_",
                " ",
            ).title()
        )

        name = (
            spec.name_template.format(
                color=readable_color,
                type=product_type,
            )
        )

        description = (
            spec.description_template.format(
                style=style_tags[0],
                type=product_type.lower(),
                color=color.replace(
                    "_",
                    " ",
                ),
                occasion=(
                    occasion_tags[0]
                    .replace(
                        "_",
                        " ",
                    )
                ),
            )
        )

        products.append(
            Product(
                sku=sku,
                name=name,
                category=spec.category,
                description=description,
                price_paise=price_paise,
                currency="INR",
                primary_color=color,
                secondary_colors=(
                    _random_tags(
                        COLOR_POOL,
                        0,
                        2,
                    )
                    or None
                ),
                style_tags=style_tags,
                occasion_tags=(
                    occasion_tags
                ),
                material=material,
                stock_quantity=(
                    stock_quantity
                ),
                image_url=(
                    _product_image_url(
                        spec.category,
                        index,
                    )
                ),
                is_active=is_active,
            )
        )

    return products


def seed(
    db: Session,
) -> tuple[int, int, int]:
    """
    Insert new products and update
    missing image URLs on existing
    products.

    Returns:
        (
            inserted_count,
            updated_count,
            skipped_count,
        )
    """

    inserted = 0
    updated = 0
    skipped = 0

    for spec in CATEGORY_SPECS:
        products = (
            _build_products(
                spec
            )
        )

        for product in products:
            existing = (
                db.query(Product)
                .filter(
                    Product.sku
                    == product.sku
                )
                .first()
            )

            if existing:
                changed = False

                if not existing.image_url:
                    existing.image_url = (
                        product.image_url
                    )

                    changed = True

                if changed:
                    db.add(existing)

                    updated += 1
                else:
                    skipped += 1

                continue

            db.add(product)

            inserted += 1

    db.commit()

    return (
        inserted,
        updated,
        skipped,
    )


def main() -> None:
    if SessionLocal is None:
        raise RuntimeError(
            "DATABASE_URL is not configured. "
            "Set it in your .env file "
            "before seeding."
        )

    db = SessionLocal()

    try:
        (
            inserted,
            updated,
            skipped,
        ) = seed(db)

        total = (
            db.query(Product)
            .count()
        )

    finally:
        db.close()

    print(
        f"Inserted: {inserted}"
    )

    print(
        f"Updated: {updated}"
    )

    print(
        f"Skipped: {skipped}"
    )

    print(
        f"Total products: {total}"
    )


if __name__ == "__main__":
    main()