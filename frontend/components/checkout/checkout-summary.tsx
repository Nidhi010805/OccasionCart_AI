import {
  formatINR,
} from "@/lib/utils/currency";

import type {
  AgentCart,
} from "@/lib/types/agent";

export function CheckoutSummary({
  cart,
}: {
  cart: AgentCart;
}) {
  return (
    <div
      className="oc-card"
      style={{ padding: 24 }}
    >
      <div
        style={{
          fontSize: 11,
          fontWeight: 800,
          color: "var(--muted)",
          marginBottom: 16,
        }}
      >
        PAYMENT SUMMARY
      </div>

      <div
        style={{
          display: "flex",
          justifyContent:
            "space-between",
        }}
      >
        <span>
          Cart version
        </span>

        <strong>
          #{cart.cart_version}
        </strong>
      </div>

      <div
        style={{
          marginTop: 18,
          paddingTop: 18,
          borderTop:
            "1px solid var(--border)",
          display: "flex",
          justifyContent:
            "space-between",
          alignItems: "end",
        }}
      >
        <span>
          Total payable
        </span>

        <strong
          className="brand-serif"
          style={{
            fontSize: 30,
            color: "var(--brand)",
          }}
        >
          {formatINR(
            cart.total_paise
          )}
        </strong>
      </div>
    </div>
  );
}