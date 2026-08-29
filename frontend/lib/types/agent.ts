import type {
  Product,
} from "./product";


export interface ShoppingIntent {
  occasion?: string | null;

  event_time?:
    | "morning"
    | "afternoon"
    | "evening"
    | "night"
    | null;

  budget_paise?: number | null;

  style_preferences: string[];

  priority_categories: string[];

  low_priority_categories: string[];

  existing_outfit_type?: string | null;

  existing_outfit_color?: string | null;

  requested_categories: string[];

  user_constraints: string[];

  needs_clarification: boolean;

  clarification_question?:
    | string
    | null;
}


export interface CategoryBudget {
  category: string;

  allocated_budget_paise: number;
}


export interface CompleteLookPlan {
  /**
   * Products selected by the agent
   * for the active shopping look.
   *
   * These are the products that can
   * become cart items.
   */
  products: Product[];

  /**
   * Extra merchant-catalog suggestions.
   *
   * These are NOT automatically added
   * to the active cart.
   */
  alternatives: Product[];

  cross_sell_suggestions: Product[];

  category_budgets:
    CategoryBudget[];

  total_paise: number;

  budget_paise: number;

  remaining_paise: number;

  within_budget: boolean;

  explanation: string;
}


export interface AgentCartItem {
  product_id: string;

  sku: string;

  name: string;

  category: string;

  image_url?:
    | string
    | null;

  quantity: number;

  unit_price_paise: number;

  line_total_paise: number;

  primary_color?:
    | string
    | null;
}


export interface AgentCart {
  session_id: string;

  cart_id: string;

  cart_version: number;

  total_paise: number;

  budget_paise: number;

  remaining_paise: number;

  within_budget: boolean;

  items: AgentCartItem[];
}


export interface AgentRunResponse {
  stage: string;

  raw_prompt: string;

  intent: ShoppingIntent;

  plan?:
    | CompleteLookPlan
    | null;

  cart?:
    | AgentCart
    | null;

  message: string;
}


export interface RefinementIntent {
  action:
    | "UPGRADE_CATEGORY"
    | "CHEAPER_CATEGORY"
    | "REMOVE_CATEGORY"
    | "REPLACE_CATEGORY"
    | "NO_CHANGE";

  category?:
    | string
    | null;

  desired_styles: string[];

  reason?:
    | string
    | null;
}


export interface AgentRefineResponse {
  refinement:
    RefinementIntent;

  cart: AgentCart;

  approval_required: boolean;

  message: string;
}