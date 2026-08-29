from __future__ import annotations

from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field

from app.models.cart import CartStatus


class CartItemAdd(BaseModel):
    product_id: UUID
    quantity: int = Field(default=1, ge=1, le=20)
    source: str | None = None


class CartItemReplace(BaseModel):
    old_product_id: UUID
    new_product_id: UUID
    quantity: int = Field(default=1, ge=1, le=20)


class CartItemRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    product_id: UUID
    quantity: int
    unit_price_paise: int
    line_total_paise: int | None = None

    product_name: str | None = None
    product_sku: str | None = None
    product_category: str | None = None
    image_url: str | None = None


class CartRead(BaseModel):
    id: UUID
    session_id: UUID
    version: int
    status: CartStatus

    total_paise: int
    budget_paise: int
    remaining_paise: int
    within_budget: bool

    items: list[CartItemRead]

    created_at: datetime
    updated_at: datetime