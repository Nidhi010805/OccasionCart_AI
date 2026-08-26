from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.config import get_settings
from app.core.database import get_db
from app.models.product import Product


router = APIRouter(
    prefix="/dev",
    tags=["Development"],
)


def _ensure_development() -> None:
    settings = get_settings()

    if settings.app_env != "development":
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Not found.",
        )


@router.post(
    "/products/{product_id}/simulate-out-of-stock",
    summary="Simulate product going out of stock",
)
def simulate_out_of_stock(
    product_id: UUID,
    db: Session = Depends(get_db),
):
    _ensure_development()

    product = db.scalar(
        select(Product).where(
            Product.id == product_id
        )
    )

    if product is None:
        raise HTTPException(
            status_code=404,
            detail={
                "code": "PRODUCT_NOT_FOUND",
                "message": "Product not found.",
            },
        )

    previous_stock = product.stock_quantity

    product.stock_quantity = 0

    db.add(product)
    db.commit()
    db.refresh(product)

    return {
        "product_id": product.id,
        "previous_stock": previous_stock,
        "new_stock": product.stock_quantity,
    }


@router.post(
    "/products/{product_id}/simulate-price-change",
    summary="Simulate product price change",
)
def simulate_price_change(
    product_id: UUID,
    new_price_paise: int,
    db: Session = Depends(get_db),
):
    _ensure_development()

    if new_price_paise <= 0:
        raise HTTPException(
            status_code=422,
            detail={
                "code": "INVALID_PRICE",
                "message": "Price must be positive.",
            },
        )

    product = db.scalar(
        select(Product).where(
            Product.id == product_id
        )
    )

    if product is None:
        raise HTTPException(
            status_code=404,
            detail={
                "code": "PRODUCT_NOT_FOUND",
                "message": "Product not found.",
            },
        )

    old_price = product.price_paise

    product.price_paise = new_price_paise

    db.add(product)
    db.commit()
    db.refresh(product)

    return {
        "product_id": product.id,
        "old_price_paise": old_price,
        "new_price_paise": product.price_paise,
    }