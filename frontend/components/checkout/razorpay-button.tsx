"use client";

import {
  CreditCard,
} from "lucide-react";

import {
  formatINR,
} from "@/lib/utils/currency";

export function RazorpayButton({
  amount,
  loading,
  disabled,
  onClick,
}: {
  amount: number;
  loading: boolean;
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      className="oc-button-primary"
      disabled={
        disabled || loading
      }
      onClick={onClick}
      style={{
        width: "100%",
      }}
    >
      <CreditCard
        size={16}
      />

      {loading
        ? "Opening Razorpay..."
        : `Pay ${formatINR(
            amount
          )}`}
    </button>
  );
}