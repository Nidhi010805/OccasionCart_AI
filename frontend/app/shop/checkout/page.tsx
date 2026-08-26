"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  useRouter,
} from "next/navigation";

import {
  ArrowLeft,
  LockKeyhole,
  ShieldCheck,
} from "lucide-react";

import {
  CheckoutSummary,
} from "@/components/checkout/checkout-summary";

import {
  ValidationStatus,
} from "@/components/checkout/validation-status";

import {
  RazorpayButton,
} from "@/components/checkout/razorpay-button";

import {
  RecoveryCard,
} from "@/components/checkout/recovery-card";

import {
  CartItem,
} from "@/components/cart/cart-item";

import {
  createCheckoutOrder,
  validateCheckout,
} from "@/lib/api/checkout";

import {
  verifyPayment,
} from "@/lib/api/payments";

import type {
  CheckoutValidation,
} from "@/lib/types/checkout";

import type {
  RazorpaySuccessResponse,
} from "@/lib/types/razorpay";

import {
  loadRazorpayScript,
} from "@/lib/utils/razorpay";

import {
  useShoppingStore,
} from "@/store/shopping-store";


export default function CheckoutPage() {
  const router = useRouter();

  const {
    cart,
    approval,
    setPayment,
  } = useShoppingStore();

  const [
    validation,
    setValidation,
  ] =
    useState<CheckoutValidation | null>(
      null
    );

  const [
    isValidating,
    setIsValidating,
  ] = useState(true);

  const [
    isPaying,
    setIsPaying,
  ] = useState(false);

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

  async function runValidation() {
    try {
      const result =
        await validateCheckout(cartId);

      setValidation(result);
      setError(null);
    } catch (requestError) {
      setValidation(null);

      setError(
        requestError instanceof Error
          ? requestError.message
          : "Checkout validation failed."
      );
    } finally {
      setIsValidating(false);
    }
  }

  void runValidation();
}, [cart]);

  if (!cart) {
    return (
      <main className="checkout-empty">
        <div className="oc-card checkout-empty-card">
          <h1>
            No checkout available
          </h1>

          <p>
            Build and approve your cart
            before checkout.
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

        <CheckoutPageStyles />
      </main>
    );
  }

  async function handlePayment() {
    if (!cart) {
      return;
    }

    setIsPaying(true);
    setError(null);

    try {
      const loaded =
        await loadRazorpayScript();

      if (!loaded) {
        throw new Error(
          "Unable to load Razorpay checkout."
        );
      }

      const order =
        await createCheckoutOrder(
          cart.cart_id
        );

      const razorpay =
        new window.Razorpay({
          key: order.key_id,

          amount:
            order.amount_paise,

          currency:
            order.currency,

          name:
            "OccasionCart AI",

          description:
            `Cart version ${order.cart_version}`,

          order_id:
            order.razorpay_order_id,

          theme: {
            color: "#5b0f22",
          },

          modal: {
            ondismiss: () => {
              setIsPaying(false);
            },
          },

          handler: async (
            response:
              RazorpaySuccessResponse
          ) => {
            try {
              const verified =
                await verifyPayment(
                  order.local_order_id,
                  response
                    .razorpay_payment_id,
                  response
                    .razorpay_signature
                );

              setPayment(
                verified
              );

              router.push(
                "/shop/success"
              );
            } catch (
              verificationError
            ) {
              setError(
                verificationError instanceof Error
                  ? verificationError.message
                  : "Payment verification failed."
              );

              setIsPaying(false);
            }
          },
        });

      razorpay.open();
    } catch (
      requestError
    ) {
      const message =
        requestError instanceof Error
          ? requestError.message
          : "Unable to start payment.";

      setError(message);
      setIsPaying(false);
    }
  }

  const validationState =
    isValidating
      ? "loading"
      : validation?.valid
        ? "valid"
        : "invalid";

  return (
    <main className="checkout-page">
      <div className="oc-container">
        <button
          className="checkout-back"
          onClick={() =>
            router.push(
              "/shop/approval"
            )
          }
        >
          <ArrowLeft size={16} />
          Back to approval
        </button>

        <header className="checkout-heading">
          <div className="oc-chip">
            <LockKeyhole
              size={14}
              color="var(--brand)"
            />
            Secure checkout
          </div>

          <h1>
            One final validation.
          </h1>

          <p>
            The backend checks the
            approved cart again before
            Razorpay receives an order.
          </p>
        </header>

        <div className="checkout-layout">
          <section className="checkout-main">
            <ValidationStatus
              state={
                validationState
              }
            />

            {error && (
              <RecoveryCard
                title="Checkout needs attention"
                message={error}
              />
            )}

            {!isValidating &&
              !validation?.valid && (
                <div className="checkout-recovery-action">
                  <button
                    className="oc-button-secondary"
                    onClick={() =>
                      router.push(
                        "/shop/recovery"
                      )
                    }
                  >
                    Open Recovery
                  </button>
                </div>
              )}

            <div className="oc-card checkout-products">
              <div className="checkout-section-title">
                <span>
                  ORDER ITEMS
                </span>

                <h2>
                  Final cart
                </h2>
              </div>

              <div className="checkout-product-list">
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

            <div className="checkout-trust">
              <ShieldCheck
                size={20}
              />

              <div>
                <strong>
                  Why validate again?
                </strong>

                <p>
                  Stock, prices, budget,
                  approval version and
                  approved amount may not
                  be bypassed by the
                  browser or AI.
                </p>
              </div>
            </div>
          </section>

          <aside className="checkout-sidebar">
            <CheckoutSummary
              cart={cart}
            />

            <div className="oc-card checkout-payment-card">
              <div className="checkout-payment-label">
                PAYMENT
              </div>

              <div className="checkout-approval-line">
                <span>
                  Approval
                </span>

                <strong>
                  {approval?.status ??
                    "Not loaded"}
                </strong>
              </div>

              <div className="checkout-approval-line">
                <span>
                  Approved version
                </span>

                <strong>
                  {approval
                    ? `#${approval.cart_version}`
                    : "—"}
                </strong>
              </div>

              <RazorpayButton
                amount={
                  cart.total_paise
                }
                loading={
                  isPaying
                }
                disabled={
                  isValidating ||
                  !validation?.valid
                }
                onClick={
                  handlePayment
                }
              />

              <p className="checkout-test-note">
                Razorpay Test Mode.
                Backend controls the
                payment amount.
              </p>
            </div>
          </aside>
        </div>
      </div>

      <CheckoutPageStyles />
    </main>
  );
}


function CheckoutPageStyles() {
  return (
    <style jsx global>{`
      .checkout-page {
        min-height: 800px;
        padding: 36px 0 110px;
      }

      .checkout-back {
        border: 0;
        background: transparent;
        padding: 0;

        display: inline-flex;
        align-items: center;
        gap: 7px;

        color: var(--muted);
        cursor: pointer;
      }

      .checkout-heading {
        margin: 30px 0 34px;
        max-width: 720px;
      }

      .checkout-heading h1 {
        margin: 14px 0 10px;

        font-size: clamp(
          42px,
          5vw,
          58px
        );

        letter-spacing: -0.04em;
      }

      .checkout-heading p {
        margin: 0;

        color: var(--muted);
        line-height: 1.7;
      }

      .checkout-layout {
        display: grid;

        grid-template-columns:
          minmax(0, 1fr)
          330px;

        gap: 24px;
        align-items: start;
      }

      .checkout-main {
        display: grid;
        gap: 18px;
      }

      .checkout-products {
        padding: 24px;
      }

      .checkout-section-title span,
      .checkout-payment-label {
        color: var(--muted);

        font-size: 10px;
        font-weight: 800;
        letter-spacing: 0.11em;
      }

      .checkout-section-title h2 {
        margin: 5px 0 17px;
        font-size: 27px;
      }

      .checkout-product-list {
        display: grid;
        gap: 12px;
      }

      .checkout-recovery-action {
        display: flex;
        justify-content:
          flex-start;
      }

      .checkout-trust {
        border:
          1px solid
          var(--border);

        border-radius: 15px;

        padding: 18px;

        display: flex;
        gap: 11px;

        color: var(--brand);
        background:
          var(--brand-soft);
      }

      .checkout-trust p {
        margin: 5px 0 0;

        color: var(--muted);
        font-size: 12px;
        line-height: 1.55;
      }

      .checkout-sidebar {
        position: sticky;
        top: 95px;

        display: grid;
        gap: 16px;
      }

      .checkout-payment-card {
        padding: 22px;
      }

      .checkout-payment-label {
        margin-bottom: 14px;
      }

      .checkout-approval-line {
        display: flex;
        justify-content:
          space-between;

        gap: 15px;

        padding: 10px 0;

        border-bottom:
          1px solid
          var(--border);

        font-size: 13px;
      }

      .checkout-approval-line span {
        color: var(--muted);
      }

      .checkout-payment-card
        button {
        margin-top: 18px;
      }

      .checkout-test-note {
        margin: 10px 0 0;

        text-align: center;

        color: var(--muted);
        font-size: 10px;
        line-height: 1.45;
      }

      .checkout-empty {
        min-height: 650px;

        display: grid;
        place-items: center;

        padding: 30px;
      }

      .checkout-empty-card {
        max-width: 500px;

        padding: 38px;
        text-align: center;
      }

      .checkout-empty-card p {
        color: var(--muted);
      }

      @media (
        max-width: 850px
      ) {
        .checkout-layout {
          grid-template-columns:
            1fr;
        }

        .checkout-sidebar {
          position: static;
        }
      }

      @media (
        max-width: 600px
      ) {
        .checkout-page {
          padding-top: 25px;
          padding-bottom: 120px;
        }

        .checkout-heading h1 {
          font-size: 40px;
        }

        .checkout-products {
          padding: 16px;
        }

        .checkout-product-list
          article {
          grid-template-columns:
            58px
            minmax(0, 1fr);
        }

        .checkout-product-list
          article
          > div:first-child {
          width: 58px !important;
          height: 58px !important;
        }

        .checkout-product-list
          article
          > strong {
          grid-column: 2;
        }

        .checkout-payment-card
          button {
          position: fixed;

          left: 12px;
          bottom: 12px;

          z-index: 45;

          width: calc(
            100% - 24px
          );

          box-shadow:
            0 10px 35px
            rgba(
              64,
              15,
              29,
              0.25
            );
        }
      }
    `}</style>
  );
}