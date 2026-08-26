"use client";

import {
  useEffect,
  useState,
} from "react";

import { useRouter } from "next/navigation";

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  LoaderCircle,
  RefreshCcw,
  ShieldAlert,
  Sparkles,
  TriangleAlert,
} from "lucide-react";

import {
  applyRecovery,
  getRecoveryPlan,
} from "@/lib/api/checkout";

import type {
  RecoveryCandidate,
  RecoveryPlan,
} from "@/lib/types/checkout";

import {
  formatINR,
} from "@/lib/utils/currency";

import {
  useShoppingStore,
} from "@/store/shopping-store";

export default function RecoveryPage() {
  const router = useRouter();

  const {
    cart,
    setCart,
  } = useShoppingStore();

  const [
    recovery,
    setRecovery,
  ] =
    useState<RecoveryPlan | null>(
      null
    );

  const [
    isLoading,
    setIsLoading,
  ] = useState(true);

  const [
    applyingId,
    setApplyingId,
  ] =
    useState<string | null>(
      null
    );

  const [
    error,
    setError,
  ] =
    useState<string | null>(
      null
    );

 useEffect(() => {
  if (!cart) return;

  const cartId = cart.cart_id;

  async function load() {
    try {
      const result = await getRecoveryPlan(
        cartId
      );

      setRecovery(result);
      setError(null);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Unable to load recovery options."
      );
    } finally {
      setIsLoading(false);
    }
  }

  void load();
}, [cart]);

    

  if (!cart) {
    return (
      <main className="recovery-empty">
        <div className="oc-card recovery-empty-card">
          <h1>
            No cart to recover
          </h1>

          <p>
            Start a shopping session first.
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

        <RecoveryStyles />
      </main>
    );
  }

  async function handleReplace(
    candidate:
      RecoveryCandidate
  ) {
    if (
      !cart ||
      !recovery?.issues.length
    ) {
      return;
    }

    const issue =
      recovery.issues[0];

    setApplyingId(
      candidate.product_id
    );

    setError(null);

    try {
      const updated =
        await applyRecovery(
          cart.cart_id,
          issue.affected_product_id,
          candidate.product_id
        );

      /*
       * Keep the existing cart items for now,
       * but update cart financial/version state.
       *
       * Backend remains source of truth.
       * When the user returns through approval,
       * a fresh approval will be required.
       */

      const nextItems =
        cart.items.map(
          (item) => {
            if (
              item.product_id !==
              issue.affected_product_id
            ) {
              return item;
            }

            return {
              ...item,

              product_id:
                candidate.product_id,

              sku:
                candidate.sku,

              name:
                candidate.name,

              category:
                candidate.category,

              unit_price_paise:
                candidate.price_paise,

              line_total_paise:
                candidate.price_paise *
                item.quantity,

              primary_color:
                candidate.primary_color,

              image_url:
                candidate.image_url,
            };
          }
        );

      setCart({
        ...cart,

        cart_version:
          updated.cart_version,

        total_paise:
          updated.total_paise,

        budget_paise:
          updated.budget_paise,

        remaining_paise:
          updated.remaining_paise,

        within_budget:
          updated.remaining_paise >=
          0,

        items: nextItems,
      });

      router.push(
        "/shop/approval"
      );
    } catch (
      requestError
    ) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Unable to apply replacement."
      );
    } finally {
      setApplyingId(null);
    }
  }

  if (isLoading) {
    return (
      <main className="recovery-loading">
        <LoaderCircle
          className="recovery-spin"
          size={30}
        />

        <strong>
          Finding safe alternatives...
        </strong>

        <RecoveryStyles />
      </main>
    );
  }

  return (
    <main className="recovery-page">
      <div className="oc-container">
        <button
          className="recovery-back"
          onClick={() =>
            router.push(
              "/shop/checkout"
            )
          }
        >
          <ArrowLeft size={16} />
          Back to checkout
        </button>

        <div className="recovery-heading">
          <div className="oc-chip">
            <ShieldAlert
              size={14}
              color="var(--brand)"
            />
            Safe recovery
          </div>

          <h1>
            Your look needs an update.
          </h1>

          <p>
            Something changed after your
            cart was prepared. OccasionCart
            will never silently substitute
            or charge you.
          </p>
        </div>

        {error && (
          <div className="recovery-error">
            <TriangleAlert
              size={18}
            />

            {error}
          </div>
        )}

        {!recovery?.recovery_required ? (
          <div className="oc-card recovery-no-issue">
            <CheckCircle2
              size={28}
            />

            <div>
              <h2>
                No recovery is required
              </h2>

              <p>
                Your cart currently has no
                stock or price issue.
              </p>
            </div>

            <button
              className="oc-button-primary"
              onClick={() =>
                router.push(
                  "/shop/checkout"
                )
              }
            >
              Return to Checkout
            </button>
          </div>
        ) : (
          <div className="recovery-grid">
            <section>
              <div className="oc-card recovery-problem">
                <div className="recovery-label">
                  WHAT CHANGED
                </div>

                {recovery.issues.map(
                  (issue) => (
                    <div
                      key={`${issue.code}-${issue.affected_product_id}`}
                      className="recovery-issue"
                    >
                      <TriangleAlert
                        size={22}
                      />

                      <div>
                        <strong>
                          {issue.code ===
                          "PRODUCT_OUT_OF_STOCK"
                            ? "Product unavailable"
                            : issue.code ===
                                "PRICE_CHANGED"
                              ? "Price changed"
                              : "Cart item changed"}
                        </strong>

                        <p>
                          {
                            issue.message
                          }
                        </p>

                        {issue.old_price_paise !=
                          null &&
                          issue.current_price_paise !=
                            null && (
                            <div className="recovery-price-change">
                              <span>
                                Previous{" "}
                                {formatINR(
                                  issue.old_price_paise
                                )}
                              </span>

                              <ArrowRight
                                size={13}
                              />

                              <span>
                                Current{" "}
                                {formatINR(
                                  issue.current_price_paise
                                )}
                              </span>
                            </div>
                          )}
                      </div>
                    </div>
                  )
                )}
              </div>

              <div className="recovery-title-row">
                <div>
                  <div className="recovery-label">
                    SAFE ALTERNATIVES
                  </div>

                  <h2>
                    Choose a replacement
                  </h2>
                </div>

                <Sparkles
                  color="var(--brand)"
                />
              </div>

              <div className="recovery-candidates">
                {recovery.candidates.length ===
                0 ? (
                  <div className="oc-card recovery-none">
                    No safe replacement is
                    currently available within
                    your budget.
                  </div>
                ) : (
                  recovery.candidates.map(
                    (
                      candidate
                    ) => (
                      <CandidateCard
                        key={
                          candidate.product_id
                        }
                        candidate={
                          candidate
                        }
                        applying={
                          applyingId ===
                          candidate.product_id
                        }
                        onApply={() =>
                          handleReplace(
                            candidate
                          )
                        }
                      />
                    )
                  )
                )}
              </div>
            </section>

            <aside className="recovery-summary-wrap">
              <div className="oc-card recovery-summary">
                <div className="recovery-label">
                  CURRENT CART
                </div>

                <div className="recovery-summary-row">
                  <span>
                    Version
                  </span>

                  <strong>
                    #{cart.cart_version}
                  </strong>
                </div>

                <div className="recovery-summary-row">
                  <span>
                    Current total
                  </span>

                  <strong>
                    {formatINR(
                      cart.total_paise
                    )}
                  </strong>
                </div>

                <div className="recovery-summary-row">
                  <span>
                    Budget
                  </span>

                  <strong>
                    {formatINR(
                      cart.budget_paise
                    )}
                  </strong>
                </div>

                <div className="recovery-consent">
                  <RefreshCcw
                    size={18}
                  />

                  <div>
                    <strong>
                      Fresh approval required
                    </strong>

                    <p>
                      Any replacement creates
                      a new cart version. Your
                      previous approval will
                      no longer authorize it.
                    </p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>

      <RecoveryStyles />
    </main>
  );
}

function CandidateCard({
  candidate,
  applying,
  onApply,
}: {
  candidate:
    RecoveryCandidate;
  applying: boolean;
  onApply: () => void;
}) {
  return (
    <article className="oc-card recovery-candidate">
      <div className="recovery-product-visual">
        {candidate.category ===
        "JEWELLERY"
          ? "💎"
          : candidate.category ===
              "FOOTWEAR"
            ? "👠"
            : candidate.category ===
                "CLUTCH"
              ? "👜"
              : "✨"}
      </div>

      <div className="recovery-product-content">
        <span>
          {candidate.category}
        </span>

        <h3>
          {candidate.name}
        </h3>

        <small>
          {candidate.sku}
          {candidate.primary_color
            ? ` • ${candidate.primary_color}`
            : ""}
        </small>

        <div className="recovery-product-numbers">
          <div>
            <small>
              Product price
            </small>

            <strong>
              {formatINR(
                candidate.price_paise
              )}
            </strong>
          </div>

          <div>
            <small>
              New cart total
            </small>

            <strong>
              {formatINR(
                candidate.projected_cart_total_paise
              )}
            </strong>
          </div>

          <div>
            <small>
              Remaining
            </small>

            <strong>
              {formatINR(
                candidate.projected_remaining_paise
              )}
            </strong>
          </div>
        </div>
      </div>

      <div className="recovery-product-action">
        <span
          className={
            candidate.within_budget
              ? "recovery-budget-ok"
              : "recovery-budget-bad"
          }
        >
          {candidate.within_budget
            ? "✓ Within budget"
            : "Over budget"}
        </span>

        <button
          className="oc-button-primary"
          onClick={onApply}
          disabled={
            applying ||
            !candidate.within_budget
          }
        >
          {applying
            ? "Applying..."
            : "Use this replacement"}

          {!applying && (
            <ArrowRight
              size={15}
            />
          )}
        </button>
      </div>
    </article>
  );
}

function RecoveryStyles() {
  return (
    <style jsx global>{`
      .recovery-page {
        min-height: 760px;
        padding: 36px 0 100px;
      }

      .recovery-back {
        border: 0;
        background: transparent;
        color: var(--muted);
        display: inline-flex;
        align-items: center;
        gap: 7px;
        cursor: pointer;
        padding: 0;
        margin-bottom: 30px;
      }

      .recovery-heading {
        max-width: 760px;
        margin-bottom: 35px;
      }

      .recovery-heading h1 {
        font-size: clamp(
          40px,
          5vw,
          58px
        );
        letter-spacing: -0.035em;
        margin: 14px 0 12px;
      }

      .recovery-heading p {
        color: var(--muted);
        line-height: 1.7;
        margin: 0;
      }

      .recovery-grid {
        display: grid;
        grid-template-columns:
          minmax(0, 1fr)
          320px;
        gap: 24px;
        align-items: start;
      }

      .recovery-label {
        font-size: 11px;
        letter-spacing: 0.11em;
        color: var(--muted);
        font-weight: 800;
      }

      .recovery-problem {
        padding: 24px;
        margin-bottom: 30px;
      }

      .recovery-issue {
        display: flex;
        gap: 13px;
        padding: 20px 0 5px;
        color: #8b2233;
      }

      .recovery-issue strong {
        font-size: 18px;
      }

      .recovery-issue p {
        color: var(--muted);
        margin: 5px 0;
        font-size: 14px;
        line-height: 1.6;
      }

      .recovery-price-change {
        display: flex;
        gap: 8px;
        align-items: center;
        margin-top: 10px;
        font-size: 12px;
      }

      .recovery-title-row {
        display: flex;
        justify-content:
          space-between;
        align-items: center;
        margin: 0 3px 15px;
      }

      .recovery-title-row h2 {
        margin: 5px 0 0;
        font-size: 29px;
      }

      .recovery-candidates {
        display: grid;
        gap: 14px;
      }

      .recovery-candidate {
        padding: 16px;
        display: grid;
        grid-template-columns:
          90px
          minmax(0, 1fr)
          auto;
        gap: 17px;
        align-items: center;
      }

      .recovery-product-visual {
        width: 90px;
        height: 90px;
        border-radius: 14px;
        display: grid;
        place-items: center;
        font-size: 34px;
        background:
          linear-gradient(
            135deg,
            #eee0da,
            #faf7f4
          );
      }

      .recovery-product-content > span {
        color: var(--brand);
        font-size: 10px;
        font-weight: 800;
        letter-spacing: 0.1em;
      }

      .recovery-product-content h3 {
        margin: 4px 0;
        font-size: 21px;
      }

      .recovery-product-content small {
        color: var(--muted);
      }

      .recovery-product-numbers {
        display: flex;
        gap: 24px;
        flex-wrap: wrap;
        margin-top: 14px;
      }

      .recovery-product-numbers div {
        display: grid;
        gap: 3px;
      }

      .recovery-product-numbers strong {
        font-size: 13px;
      }

      .recovery-product-action {
        display: grid;
        gap: 10px;
        min-width: 180px;
      }

      .recovery-budget-ok {
        text-align: right;
        color: var(--success);
        font-size: 12px;
        font-weight: 700;
      }

      .recovery-budget-bad {
        text-align: right;
        color: #992338;
        font-size: 12px;
      }

      .recovery-summary-wrap {
        position: sticky;
        top: 94px;
      }

      .recovery-summary {
        padding: 23px;
      }

      .recovery-summary-row {
        display: flex;
        justify-content:
          space-between;
        padding: 12px 0;
        border-bottom:
          1px solid
          var(--border);
        font-size: 14px;
      }

      .recovery-summary-row span {
        color: var(--muted);
      }

      .recovery-consent {
        margin-top: 18px;
        display: flex;
        gap: 10px;
        padding: 14px;
        border-radius: 12px;
        background:
          var(--brand-soft);
        color: var(--brand);
      }

      .recovery-consent p {
        color: var(--muted);
        margin: 4px 0 0;
        font-size: 12px;
        line-height: 1.55;
      }

      .recovery-error {
        margin-bottom: 20px;
        border:
          1px solid #e8bfc6;
        background: #fff3f5;
        color: #8b2233;
        border-radius: 12px;
        padding: 14px;
        display: flex;
        gap: 9px;
      }

      .recovery-no-issue {
        max-width: 720px;
        padding: 30px;
        display: grid;
        grid-template-columns:
          auto minmax(0, 1fr) auto;
        gap: 16px;
        align-items: center;
        color: var(--success);
      }

      .recovery-no-issue h2 {
        color: var(--foreground);
        margin: 0;
      }

      .recovery-no-issue p {
        color: var(--muted);
        margin: 5px 0 0;
      }

      .recovery-none {
        padding: 25px;
        color: var(--muted);
      }

      .recovery-loading,
      .recovery-empty {
        min-height: 650px;
        display: grid;
        place-items: center;
        align-content: center;
        gap: 14px;
        padding: 30px;
      }

      .recovery-empty-card {
        padding: 35px;
        text-align: center;
        max-width: 500px;
      }

      .recovery-empty-card p {
        color: var(--muted);
      }

      .recovery-spin {
        animation:
          recovery-spin
          0.9s linear infinite;
      }

      @keyframes recovery-spin {
        to {
          transform:
            rotate(360deg);
        }
      }

      @media (
        max-width: 900px
      ) {
        .recovery-grid {
          grid-template-columns:
            minmax(0, 1fr)
            270px;
        }

        .recovery-candidate {
          grid-template-columns:
            74px
            minmax(0, 1fr);
        }

        .recovery-product-visual {
          width: 74px;
          height: 74px;
        }

        .recovery-product-action {
          grid-column:
            1 / -1;
          display: flex;
          align-items: center;
          justify-content:
            space-between;
        }
      }

      @media (
        max-width: 760px
      ) {
        .recovery-grid {
          grid-template-columns:
            1fr;
        }

        .recovery-summary-wrap {
          position: static;
        }

        .recovery-page {
          padding-top: 25px;
        }
      }

      @media (
        max-width: 520px
      ) {
        .recovery-candidate {
          grid-template-columns:
            58px
            minmax(0, 1fr);
          padding: 14px;
        }

        .recovery-product-visual {
          width: 58px;
          height: 58px;
        }

        .recovery-product-numbers {
          grid-column:
            1 / -1;
          gap: 14px;
        }

        .recovery-product-action {
          flex-direction:
            column;
          align-items:
            stretch;
        }

        .recovery-budget-ok,
        .recovery-budget-bad {
          text-align: left;
        }

        .recovery-no-issue {
          grid-template-columns:
            1fr;
        }

        .recovery-heading h1 {
          font-size: 38px;
        }
      }
    `}</style>
  );
}