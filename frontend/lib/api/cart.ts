import { apiClient } from "./client";

import type {
	AgentCart,
} from "@/lib/types/agent";

interface CartResponse {
	id: string;
	session_id: string;
	version: number;
	status: string;
	total_paise: number;
	budget_paise: number;
	remaining_paise: number;
	within_budget: boolean;
	items: Array<{
		product_id: string;
		quantity: number;
		unit_price_paise: number;
		line_total_paise: number;
		product_name?: string | null;
		product_sku?: string | null;
		product_category?: string | null;
		image_url?: string | null;
	}>;
}

export async function addProductToCart(
	cartId: string,
	productId: string,
): Promise<AgentCart> {
	const response = await apiClient.post<CartResponse>(
		`/carts/${cartId}/items`,
		{
			product_id: productId,
			quantity: 1,
			source: "cross_sell",
		},
	);

	const cart = response.data;

	return {
		session_id: cart.session_id,
		cart_id: cart.id,
		cart_version: cart.version,
		total_paise: cart.total_paise,
		budget_paise: cart.budget_paise,
		remaining_paise: cart.remaining_paise,
		within_budget: cart.within_budget,
		items: cart.items.map((item) => ({
			product_id: item.product_id,
			sku: item.product_sku ?? "",
			name: item.product_name ?? "Catalog product",
			category: item.product_category ?? "PRODUCT",
			image_url: item.image_url,
			quantity: item.quantity,
			unit_price_paise: item.unit_price_paise,
			line_total_paise: item.line_total_paise,
		})),
	};
}
