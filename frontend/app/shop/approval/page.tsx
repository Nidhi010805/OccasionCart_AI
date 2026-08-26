"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { approveCart } from "@/lib/api/approvals";
import { formatINR } from "@/lib/utils/currency";
import { useShoppingStore } from "@/store/shopping-store";

export default function ApprovalPage() {
  const router = useRouter();

  const {
    cart,
    intent,
    setApproval,
  } = useShoppingStore();

  const [isApproving, setIsApproving] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  async function handleApprove() {
    if (!cart) return;

    setIsApproving(true);
    setError(null);

    try {
      const approval = await approveCart(
        cart.cart_id
      );

      setApproval(approval);

      router.push("/shop/checkout");
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Unable to approve cart."
      );
    } finally {
      setIsApproving(false);
    }
  }

  if (!cart) {
    return (
      <main className="approval-empty">
        <div className="oc-card approval-empty-card">
          <h1>No cart to approve</h1>

          <p>
            Build your AI-curated cart first.
          </p>

          <button
            className="oc-button-primary"
            onClick={() =>
              router.push("/shop")
            }
          >
            Start Shopping
          </button>
        </div>

        <style jsx>{`
          .approval-empty {
            min-height: 650px;
            display: grid;
            place-items: center;
            padding: 25px;
          }

          .approval-empty-card {
            max-width: 500px;
            padding: 35px;
            text-align: center;
          }

          .approval-empty-card p {
            color: var(--muted);
          }
        `}</style>
      </main>
    );
  }

  return (
    <main className="approval-page">
      <div className="oc-container">
        <button
          className="approval-back"
          onClick={() =>
            router.push("/shop/cart")
          }
        >
          <ArrowLeft size={16} />
          Back to cart
        </button>

        <div className="approval-heading">
          <div className="oc-chip">
            <ShieldCheck
              size={14}
              color="var(--brand)"
            />
            Explicit consent
          </div>

          <h1>
            Review before you approve
          </h1>

          <p>
            AI built this cart, but payment
            cannot proceed until you approve
            this exact cart version and amount.
          </p>
        </div>

        <div className="approval-grid">
          <section className="approval-left">
            <div className="oc-card approval-cart-card">
              <div className="approval-cart-header">
                <div>
                  <span>CART VERSION</span>

                  <strong>
                    #{cart.cart_version}
                  </strong>
                </div>

                <div className="approval-valid">
                  <CheckCircle2 size={16} />
                  Within budget
                </div>
              </div>

              <div className="approval-items">
                {cart.items.map((item) => (
                  <article
                    key={item.product_id}
                    className="approval-item"
                  >
                    <div className="approval-item-image">
                      {item.category ===
                      "JEWELLERY"
                        ? "💎"
                        : item.category ===
                            "FOOTWEAR"
                          ? "👠"
                          : item.category ===
                              "CLUTCH"
                            ? "👜"
                            : "✨"}
                    </div>

                    <div className="approval-item-main">
                      <span>
                        {item.category}
                      </span>

                      <h3>
                        {item.name}
                      </h3>

                      <small>
                        {item.sku}
                        {item.primary_color
                          ? ` • ${item.primary_color}`
                          : ""}
                      </small>
                    </div>

                    <div className="approval-item-price">
                      <strong>
                        {formatINR(
                          item.line_total_paise
                        )}
                      </strong>

                      <small>
                        Qty {item.quantity}
                      </small>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="oc-card approval-context">
              <div>
                <Sparkles
                  size={18}
                  color="var(--brand)"
                />

                <div>
                  <strong>
                    AI context
                  </strong>

                  <p>
                    {intent?.occasion
                      ? `Occasion: ${intent.occasion}`
                      : "Occasion not specified"}

                    {intent?.event_time
                      ? ` • ${intent.event_time}`
                      : ""}
                  </p>
                </div>
              </div>

              <p>
                The AI can recommend and refine,
                but backend policy controls the
                cart and only you can approve the
                final version.
              </p>
            </div>
          </section>

          <aside className="approval-summary-column">
            <div className="oc-card approval-summary">
              <div className="approval-summary-label">
                APPROVAL SUMMARY
              </div>

              <div className="approval-summary-row">
                <span>Items</span>

                <strong>
                  {cart.items.length}
                </strong>
              </div>

              <div className="approval-summary-row">
                <span>
                  Cart version
                </span>

                <strong>
                  #{cart.cart_version}
                </strong>
              </div>

              <div className="approval-summary-row">
                <span>Budget</span>

                <strong>
                  {formatINR(
                    cart.budget_paise
                  )}
                </strong>
              </div>

              <div className="approval-summary-row">
                <span>
                  Remaining
                </span>

                <strong>
                  {formatINR(
                    cart.remaining_paise
                  )}
                </strong>
              </div>

              <div className="approval-total">
                <span>
                  Amount to approve
                </span>

                <strong>
                  {formatINR(
                    cart.total_paise
                  )}
                </strong>
              </div>

              <div className="approval-security">
                <LockKeyhole size={18} />

                <div>
                  <strong>
                    What happens after approval?
                  </strong>

                  <p>
                    Checkout validates stock,
                    price, budget, cart version
                    and this exact approved
                    amount again.
                  </p>
                </div>
              </div>

              {error && (
                <div className="approval-error">
                  {error}
                </div>
              )}

              <button
                className="oc-button-primary approval-submit"
                disabled={isApproving}
                onClick={handleApprove}
              >
                {isApproving
                  ? "Approving..."
                  : `Approve ${formatINR(
                      cart.total_paise
                    )}`}

                {!isApproving && (
                  <ArrowRight size={16} />
                )}
              </button>

              <p className="approval-consent-copy">
                By approving, you consent to
                this exact cart version and
                amount. No payment is initiated
                yet.
              </p>
            </div>
          </aside>
        </div>
      </div>

      <style jsx>{`
        .approval-page {
          padding: 36px 0 90px;
          min-height: 760px;
        }

        .approval-back {
          border: 0;
          background: transparent;
          display: inline-flex;
          gap: 7px;
          align-items: center;
          color: var(--muted);
          cursor: pointer;
          padding: 0;
          margin-bottom: 30px;
          font-size: 14px;
        }

        .approval-heading {
          max-width: 720px;
          margin-bottom: 34px;
        }

        .approval-heading h1 {
          font-size: clamp(
            40px,
            5vw,
            58px
          );
          letter-spacing: -0.035em;
          margin: 14px 0 12px;
        }

        .approval-heading p {
          color: var(--muted);
          line-height: 1.7;
          margin: 0;
          max-width: 640px;
        }

        .approval-grid {
          display: grid;
          grid-template-columns:
            minmax(0, 1fr) 350px;
          gap: 24px;
          align-items: start;
        }

        .approval-left {
          display: grid;
          gap: 18px;
        }

        .approval-cart-card {
          padding: 24px;
        }

        .approval-cart-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 18px;
        }

        .approval-cart-header span,
        .approval-summary-label {
          color: var(--muted);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.11em;
          display: block;
        }

        .approval-cart-header strong {
          display: block;
          margin-top: 4px;
        }

        .approval-valid {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: var(--success);
          font-size: 13px;
          font-weight: 750;
        }

        .approval-items {
          display: grid;
          gap: 12px;
        }

        .approval-item {
          display: grid;
          grid-template-columns:
            76px minmax(0, 1fr) auto;
          gap: 15px;
          align-items: center;
          border: 1px solid
            var(--border);
          border-radius: 14px;
          background: #fffdfb;
          padding: 15px;
        }

        .approval-item-image {
          width: 76px;
          height: 76px;
          border-radius: 12px;
          display: grid;
          place-items: center;
          font-size: 29px;
          background: linear-gradient(
            135deg,
            #efe3dd,
            #faf6f3
          );
        }

        .approval-item-main > span {
          color: var(--brand);
          font-size: 10px;
          letter-spacing: 0.1em;
          font-weight: 800;
        }

        .approval-item-main h3 {
          font-size: 20px;
          margin: 4px 0;
        }

        .approval-item-main small,
        .approval-item-price small {
          color: var(--muted);
        }

        .approval-item-price {
          text-align: right;
        }

        .approval-item-price strong {
          display: block;
          margin-bottom: 5px;
        }

        .approval-context {
          padding: 22px;
        }

        .approval-context > div {
          display: flex;
          gap: 10px;
          align-items: flex-start;
        }

        .approval-context p {
          color: var(--muted);
          font-size: 13px;
          line-height: 1.65;
          margin-bottom: 0;
        }

        .approval-summary-column {
          position: sticky;
          top: 94px;
        }

        .approval-summary {
          padding: 24px;
        }

        .approval-summary-label {
          margin-bottom: 19px;
        }

        .approval-summary-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 11px 0;
          border-bottom:
            1px solid var(--border);
          font-size: 14px;
        }

        .approval-summary-row span {
          color: var(--muted);
        }

        .approval-total {
          padding: 20px 0;
          display: flex;
          justify-content: space-between;
          align-items: end;
          gap: 15px;
        }

        .approval-total span {
          color: var(--muted);
          font-size: 13px;
        }

        .approval-total strong {
          font-family:
            Georgia,
            "Times New Roman",
            serif;
          font-size: 31px;
          color: var(--brand);
        }

        .approval-security {
          border-radius: 13px;
          background: var(--brand-soft);
          padding: 15px;
          display: flex;
          gap: 10px;
          color: var(--brand);
        }

        .approval-security p {
          margin: 5px 0 0;
          color: var(--muted);
          font-size: 12px;
          line-height: 1.55;
        }

        .approval-submit {
          width: 100%;
          margin-top: 17px;
          min-height: 50px;
        }

        .approval-consent-copy {
          color: var(--muted);
          text-align: center;
          font-size: 11px;
          line-height: 1.5;
          margin: 12px 5px 0;
        }

        .approval-error {
          margin-top: 15px;
          background: #fff1f3;
          border: 1px solid #e9c4cb;
          padding: 12px;
          color: #8b1e31;
          border-radius: 10px;
          font-size: 13px;
        }

        @media (max-width: 900px) {
          .approval-grid {
            grid-template-columns:
              minmax(0, 1fr) 300px;
          }
        }

        @media (max-width: 760px) {
          .approval-page {
            padding-top: 25px;
            padding-bottom: 120px;
          }

          .approval-grid {
            grid-template-columns: 1fr;
          }

          .approval-summary-column {
            position: static;
          }

          .approval-item {
            grid-template-columns:
              62px minmax(0, 1fr);
          }

          .approval-item-image {
            width: 62px;
            height: 62px;
          }

          .approval-item-price {
            grid-column: 2;
            text-align: left;
          }

          .approval-submit {
            position: fixed;
            bottom: 12px;
            left: 12px;
            width: calc(100% - 24px);
            z-index: 45;
            box-shadow:
              0 10px 35px
              rgba(64, 15, 29, 0.25);
          }
        }

        @media (max-width: 480px) {
          .approval-cart-card,
          .approval-summary,
          .approval-context {
            padding: 17px;
          }

          .approval-cart-header {
            align-items: flex-start;
            flex-direction: column;
          }

          .approval-heading h1 {
            font-size: 38px;
          }

          .approval-total {
            align-items: flex-start;
            flex-direction: column;
          }

          .approval-total strong {
            font-size: 29px;
          }
        }
      `}</style>
    </main>
  );
}