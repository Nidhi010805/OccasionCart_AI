"use client";

import {
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

export function ApprovalBanner({
  onApprove,
}: {
  onApprove: () => void;
}) {
  return (
    <div
      style={{
        padding: 20,
        border:
          "1px solid var(--border)",
        borderRadius: 16,
        background:
          "var(--brand-soft)",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: 8,
          color: "var(--brand)",
          fontWeight: 750,
        }}
      >
        <ShieldCheck
          size={18}
        />
        Approval required
      </div>

      <p
        style={{
          color: "var(--muted)",
          fontSize: 13,
          lineHeight: 1.6,
        }}
      >
        AI can build and refine, but only
        you can approve the final cart.
      </p>

      <button
        className="oc-button-primary"
        onClick={onApprove}
        style={{
          width: "100%",
        }}
      >
        Review & Approve
        <ArrowRight size={16} />
      </button>
    </div>
  );
}