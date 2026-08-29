from __future__ import annotations

from typing import Literal
from uuid import UUID

from pydantic import (
    BaseModel,
    Field,
    field_validator,
)

EventTime = Literal[
    "morning",
    "afternoon",
    "evening",
    "night",
]

AllowedCategory = Literal[
    "JEWELLERY",
    "FOOTWEAR",
    "CLUTCH",
    "MAKEUP",
    "ACCESSORY",
    "OUTFIT",
]

RefinementAction = Literal[
    "UPGRADE_CATEGORY",
    "CHEAPER_CATEGORY",
    "REMOVE_CATEGORY",
    "REPLACE_CATEGORY",
    "NO_CHANGE",
]


class ShoppingIntent(BaseModel):
    occasion: str | None = Field(
        default=None,
        description=(
            "Shopping occasion such as wedding, party, "
            "farewell, date, or office event."
        ),
    )

    event_time: EventTime | None = Field(
        default=None,
        description=(
            "Time of the event if explicitly or "
            "reasonably stated."
        ),
    )

    budget_paise: int | None = Field(
        default=None,
        ge=1,
        description=(
            "Total shopping budget converted to "
            "integer INR paise."
        ),
    )

    style_preferences: list[str] = Field(
        default_factory=list,
        description=(
            "Normalized style preferences such as "
            "royal, elegant, minimal, traditional."
        ),
    )

    priority_categories: list[AllowedCategory] = Field(
        default_factory=list,
        description=(
            "Categories the user wants to prioritize "
            "or spend more on."
        ),
    )

    low_priority_categories: list[AllowedCategory] = Field(
        default_factory=list,
        description=(
            "Categories where the user prefers to "
            "save money or compromise."
        ),
    )

    existing_outfit_type: str | None = Field(
        default=None,
        description=(
            "Existing outfit type, e.g. lehenga, "
            "saree, dress."
        ),
    )

    existing_outfit_color: str | None = Field(
        default=None,
        description=(
            "Normalized color of the outfit "
            "the user already owns."
        ),
    )

    requested_categories: list[AllowedCategory] = Field(
        default_factory=list,
        description=(
            "Categories explicitly requested "
            "by the user."
        ),
    )

    user_constraints: list[str] = Field(
        default_factory=list,
        description=(
            "Other meaningful user requirements "
            "that should be preserved."
        ),
    )

    needs_clarification: bool = Field(
        default=False,
        description=(
            "True only when critical information "
            "is missing or ambiguous."
        ),
    )

    clarification_question: str | None = Field(
        default=None,
        description=(
            "One concise clarification question, "
            "only if truly necessary."
        ),
    )

    @field_validator(
        "style_preferences",
        "user_constraints",
    )
    @classmethod
    def normalize_strings(
        cls,
        values: list[str],
    ) -> list[str]:
        output: list[str] = []

        for value in values:
            cleaned = value.strip().lower()

            if cleaned and cleaned not in output:
                output.append(cleaned)

        return output


class IntentParseRequest(BaseModel):
    prompt: str = Field(
        ...,
        min_length=3,
        max_length=3000,
    )


class IntentParseResponse(BaseModel):
    raw_prompt: str
    intent: ShoppingIntent


class PlannedProduct(BaseModel):
    product_id: UUID
    sku: str
    name: str
    category: str

    price_paise: int
    quantity: int = 1

    primary_color: str | None = None
    image_url: str | None = None

    reason: str


class CategoryBudget(BaseModel):
    category: AllowedCategory
    allocated_budget_paise: int


class CompleteLookPlan(BaseModel):
    # Products actually selected for the active look/cart.
    products: list[PlannedProduct]

    # Extra catalog suggestions shown to the shopper.
    # These are NOT automatically added to the cart.
    alternatives: list[PlannedProduct] = Field(
        default_factory=list,
        description=(
            "Alternative merchant catalog products "
            "the shopper may consider. These are "
            "suggestions only and are not included "
            "in the active cart."
        ),
    )

    cross_sell_suggestions: list[PlannedProduct] = Field(
        default_factory=list,
        description=(
            "Optional complementary catalog products that fit the "
            "remaining budget and require explicit customer consent."
        ),
    )

    category_budgets: list[CategoryBudget]

    total_paise: int
    budget_paise: int
    remaining_paise: int

    within_budget: bool

    explanation: str


class LookPlanRequest(BaseModel):
    prompt: str = Field(
        ...,
        min_length=3,
        max_length=3000,
    )


class LookPlanResponse(BaseModel):
    raw_prompt: str
    intent: ShoppingIntent
    plan: CompleteLookPlan


class RefinementIntent(BaseModel):
    action: RefinementAction

    category: AllowedCategory | None = None

    desired_styles: list[str] = Field(
        default_factory=list,
    )

    reason: str | None = None


class AgentCartItemRead(BaseModel):
    product_id: UUID
    sku: str
    name: str
    category: str

    quantity: int

    unit_price_paise: int
    line_total_paise: int

    primary_color: str | None = None
    image_url: str | None = None


class AgentCartRead(BaseModel):
    session_id: UUID
    cart_id: UUID

    cart_version: int

    total_paise: int
    budget_paise: int
    remaining_paise: int
    within_budget: bool

    items: list[AgentCartItemRead]


class AgentBuildCartRequest(BaseModel):
    prompt: str = Field(
        ...,
        min_length=3,
        max_length=3000,
    )


class AgentBuildCartResponse(BaseModel):
    raw_prompt: str

    intent: ShoppingIntent
    plan: CompleteLookPlan

    cart: AgentCartRead

    message: str


class AgentRefineRequest(BaseModel):
    session_id: UUID

    message: str = Field(
        ...,
        min_length=3,
        max_length=1500,
    )


class AgentRefineResponse(BaseModel):
    refinement: RefinementIntent

    cart: AgentCartRead

    approval_required: bool

    message: str


class AgentRunRequest(BaseModel):
    prompt: str = Field(
        ...,
        min_length=3,
        max_length=3000,
    )

    create_cart: bool = True


class AgentRunResponse(BaseModel):
    stage: str

    raw_prompt: str

    intent: ShoppingIntent

    plan: CompleteLookPlan | None = None

    cart: AgentCartRead | None = None

    message: str