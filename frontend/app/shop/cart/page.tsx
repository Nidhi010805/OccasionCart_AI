"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  ArrowLeft,
  Sparkles,
} from "lucide-react";

import { IntentSummary } from "@/components/agent/intent-summary";
import { RefinementChat } from "@/components/agent/refinement-chat";
import { AgentStatus } from "@/components/agent/agent-status";

import { CartItem } from "@/components/cart/cart-item";
import { CartSummary } from "@/components/cart/cart-summary";
import { ApprovalBanner } from "@/components/cart/approval-banner";

import { refineCart } from "@/lib/api/agent";

import {
  useShoppingStore,
} from "@/store/shopping-store";


export default function CartPage() {
  const router = useRouter();

  const {
    intent,
    cart,
    setCart,
  } = useShoppingStore();

  const [
    refinementMessage,
    setRefinementMessage,
  ] = useState("");

  const [
    isRefining,
    setIsRefining,
  ] = useState(false);

  const [
    statusMessage,
    setStatusMessage,
  ] = useState<string | null>(
    null
  );

  const [
    error,
    setError,
  ] = useState<string | null>(
    null
  );

  if (!cart) {
    return (
      <main className="cart-empty">
        <div className="oc-card cart-empty-card">
          <Sparkles
            size={28}
            color="var(--brand)"
          />

          <h1>
            No active cart
          </h1>

          <p>
            Start with your occasion and
            let OccasionCart AI build a
            complete look first.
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

        <CartPageStyles />
      </main>
    );
  }

  async function handleRefine() {
    if (!cart) {
      return;
    }

    const message =
      refinementMessage.trim();

    if (!message) {
      return;
    }

    setIsRefining(true);
    setError(null);
    setStatusMessage(null);

    try {
      const result =
        await refineCart(
          cart.session_id,
          message
        );

      setCart(result.cart);

      setStatusMessage(
        result.message
      );

      setRefinementMessage("");
    } catch (
      requestError
    ) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Unable to refine your cart."
      );
    } finally {
      setIsRefining(false);
    }
  }

  return (
    <main className="cart-page">
      <div className="oc-container">
        <button
          className="cart-back"
          onClick={() =>
            router.push(
              "/shop/plan"
            )
          }
        >
          <ArrowLeft size={16} />
          Back to plan
        </button>

        <header className="cart-heading">
          <div className="oc-chip">
            <Sparkles
              size={14}
              color="var(--brand)"
            />
            AI-generated cart
          </div>

          <h1>
            Review and refine your look.
          </h1>

          <p>
            Every product is from the
            merchant catalog. You can
            still ask the AI to make one
            category more premium,
            cheaper, different or remove
            it.
          </p>
        </header>

        <div className="cart-layout">
          <section className="cart-main">
            {intent && (
              <IntentSummary
                intent={intent}
              />
            )}

            <div className="oc-card cart-products">
              <div className="cart-products-header">
                <div>
                  <span>
                    CURRENT CART
                  </span>

                  <h2>
                    {cart.items.length}{" "}
                    {cart.items.length ===
                    1
                      ? "item"
                      : "items"}
                  </h2>
                </div>

                <strong>
                  Version #
                  {cart.cart_version}
                </strong>
              </div>

              <div className="cart-products-list">
                {cart.items.map(
                  (item) => (
                    <CartItem
                      key={
                        item.product_id
                      }
                      item={item}
                    />
                  )
                )}
              </div>
            </div>

            <RefinementChat
              value={
                refinementMessage
              }
              loading={
                isRefining
              }
              onChange={
                setRefinementMessage
              }
              onSubmit={
                handleRefine
              }
            />

            {statusMessage && (
              <AgentStatus
                type="success"
                message={
                  statusMessage
                }
              />
            )}

            {error && (
              <AgentStatus
                type="error"
                message={error}
              />
            )}
          </section>

          <aside className="cart-sidebar">
            <CartSummary
              cart={cart}
            />

            <ApprovalBanner
              onApprove={() =>
                router.push(
                  "/shop/approval"
                )
              }
            />
          </aside>
        </div>
      </div>

      <CartPageStyles />
    </main>
  );
}


function CartPageStyles() {
  return (
    <style jsx global>{`
      .cart-page {
        min-height: 800px;
        padding: 36px 0 100px;
      }

      .cart-back {
        border: 0;
        background: transparent;
        padding: 0;
        color: var(--muted);
        cursor: pointer;

        display: inline-flex;
        align-items: center;
        gap: 7px;
      }

      .cart-heading {
        margin: 30px 0 34px;
        max-width: 760px;
      }

      .cart-heading h1 {
        margin: 14px 0 10px;

        font-size: clamp(
          42px,
          5vw,
          58px
        );

        letter-spacing: -0.04em;
      }

      .cart-heading p {
        margin: 0;
        color: var(--muted);
        line-height: 1.7;
      }

      .cart-layout {
        display: grid;

        grid-template-columns:
          minmax(0, 1fr)
          330px;

        gap: 24px;
        align-items: start;
      }

      .cart-main {
        display: grid;
        gap: 18px;
      }

      .cart-products {
        padding: 24px;
      }

      .cart-products-header {
        display: flex;
        justify-content:
          space-between;
        align-items: flex-start;

        gap: 20px;

        margin-bottom: 17px;
      }

      .cart-products-header span {
        color: var(--muted);
        font-size: 10px;
        font-weight: 800;
        letter-spacing: 0.11em;
      }

      .cart-products-header h2 {
        margin: 5px 0 0;
        font-size: 27px;
      }

      .cart-products-header > strong {
        color: var(--brand);
        font-size: 12px;
      }

      .cart-products-list {
        display: grid;
        gap: 12px;
      }

      .cart-sidebar {
        position: sticky;
        top: 95px;

        display: grid;
        gap: 16px;
      }

      .cart-empty {
        min-height: 650px;

        display: grid;
        place-items: center;

        padding: 30px;
      }

      .cart-empty-card {
        max-width: 500px;

        padding: 38px;
        text-align: center;
      }

      .cart-empty-card p {
        color: var(--muted);
        line-height: 1.6;
      }

      @media (
        max-width: 850px
      ) {
        .cart-layout {
          grid-template-columns:
            1fr;
        }

        .cart-sidebar {
          position: static;
        }
      }

      @media (
        max-width: 600px
      ) {
        .cart-page {
          padding-top: 25px;
        }

        .cart-heading h1 {
          font-size: 40px;
        }

        .cart-products {
          padding: 16px;
        }

        .cart-products-header {
          flex-direction:
            column;

          gap: 8px;
        }

        .cart-products-list
          article {
          grid-template-columns:
            58px
            minmax(0, 1fr);
        }

        .cart-products-list
          article
          > div:first-child {
          width: 58px !important;
          height: 58px !important;
        }

        .cart-products-list
          article
          > strong {
          grid-column: 2;
        }
      }
    `}</style>
  );
}