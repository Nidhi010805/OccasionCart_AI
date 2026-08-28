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
  CheckCircle2,
  CreditCard,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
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
  formatINR,
} from "@/lib/utils/currency";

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
    if (!cart) {
      return;
    }

    const cartId =
      cart.cart_id;

    async function runValidation() {
      setIsValidating(true);

      try {
        const result =
          await validateCheckout(
            cartId
          );

        setValidation(result);
        setError(null);
      } catch (
        requestError
      ) {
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
        <div className="checkout-empty-card">
          <div className="checkout-empty-icon">
            <LockKeyhole
              size={23}
            />
          </div>

          <span>
            NO CHECKOUT AVAILABLE
          </span>

          <h1>
            Approve your cart
            before checkout.
          </h1>

          <p>
            OccasionCart needs an
            approved cart before it can
            validate and create a
            payment order.
          </p>

          <button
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
                  response.razorpay_payment_id,
                  response.razorpay_signature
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
                verificationError instanceof
                  Error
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
      <div className="checkout-glow checkout-glow-left" />
      <div className="checkout-glow checkout-glow-right" />

      <div className="oc-container checkout-container">
        <button
          className="checkout-back"
          onClick={() =>
            router.push(
              "/shop/approval"
            )
          }
        >
          <ArrowLeft size={15} />
          Back to approval
        </button>


        <header className="checkout-heading">
          <div className="checkout-eyebrow">
            <LockKeyhole
              size={13}
            />

            SECURE CHECKOUT
          </div>

          <h1>
            One final check.
            <span>
              Then you&apos;re ready to pay.
            </span>
          </h1>

          <p>
            Before Razorpay receives an
            order, OccasionCart validates
            your approved cart one more
            time against live backend
            state.
          </p>

          <div className="checkout-heading-meta">
            <span>
              <CheckCircle2
                size={13}
              />
              Stock checked
            </span>

            <span>
              <ShieldCheck
                size={13}
              />
              Approval verified
            </span>

            <span>
              <CreditCard
                size={13}
              />
              Amount locked
            </span>
          </div>
        </header>


        <div className="checkout-layout">
          <section className="checkout-main">
            <div className="checkout-validation-shell">
              <div className="checkout-section-intro">
                <div>
                  <span>
                    BACKEND VALIDATION
                  </span>

                  <h2>
                    Checkout readiness
                  </h2>
                </div>

                <div className="checkout-section-icon">
                  <ShieldCheck
                    size={17}
                  />
                </div>
              </div>

              <ValidationStatus
                state={
                  validationState
                }
              />
            </div>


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


            <div className="checkout-products">
              <div className="checkout-products-head">
                <div>
                  <span>
                    ORDER ITEMS
                  </span>

                  <h2>
                    Final approved cart
                  </h2>

                  <p>
                    These are the exact
                    items included in your
                    current checkout.
                  </p>
                </div>

                <div className="checkout-item-count">
                  <strong>
                    {cart.items.length}
                  </strong>

                  <span>
                    {cart.items.length === 1
                      ? "item"
                      : "items"}
                  </span>
                </div>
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
              <div className="checkout-trust-icon">
                <ShieldCheck
                  size={18}
                />
              </div>

              <div>
                <strong>
                  Why validate again?
                </strong>

                <p>
                  Stock, prices, cart
                  version, approval and
                  approved amount are
                  checked again by the
                  backend. Neither the
                  browser nor AI can
                  bypass these rules.
                </p>
              </div>
            </div>
          </section>


          <aside className="checkout-sidebar">
            <div className="checkout-summary-shell">
              <div className="checkout-sidebar-heading">
                <span>
                  ORDER SUMMARY
                </span>

                <h2>
                  Your checkout
                </h2>
              </div>

              <CheckoutSummary
                cart={cart}
              />
            </div>


            <div className="checkout-payment-card">
              <div className="checkout-payment-head">
                <div className="checkout-payment-icon">
                  <LockKeyhole
                    size={18}
                  />
                </div>

                <div>
                  <span>
                    PAYMENT
                  </span>

                  <h3>
                    Secure payment
                  </h3>
                </div>
              </div>


              <div className="checkout-approval-line">
                <span>
                  Approval
                </span>

                <strong
                  className={
                    approval?.status
                      ? "checkout-approved"
                      : ""
                  }
                >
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


              <div className="checkout-payment-total">
                <span>
                  AMOUNT TO PAY
                </span>

                <strong>
                  {formatINR(
                    cart.total_paise
                  )}
                </strong>

                <small>
                  Backend-controlled
                  checkout amount
                </small>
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


              <div className="checkout-payment-security">
                <LockKeyhole
                  size={12}
                />

                Payment starts only
                after successful backend
                validation.
              </div>


              <p className="checkout-test-note">
                Razorpay Test Mode
              </p>
            </div>


            <div className="checkout-security-note">
              <ShieldCheck
                size={17}
              />

              <div>
                <strong>
                  Protected checkout
                </strong>

                <p>
                  Your approved amount
                  cannot be changed by
                  frontend code before
                  payment.
                </p>
              </div>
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
        position: relative;
        isolation: isolate;

        min-height: 100vh;

        overflow: hidden;

        padding:
          42px 0 110px;

        background:
          linear-gradient(
            180deg,
            #fffdfb 0%,
            #faf5f2 55%,
            #fffdfb 100%
          );
      }


      .checkout-glow {
        position: absolute;
        z-index: -1;

        border-radius: 999px;

        filter: blur(100px);

        pointer-events: none;
      }


      .checkout-glow-left {
        width: 360px;
        height: 360px;

        left: -190px;
        top: 250px;

        background:
          rgba(
            112,
            38,
            58,
            0.07
          );
      }


      .checkout-glow-right {
        width: 320px;
        height: 320px;

        right: -170px;
        top: 550px;

        background:
          rgba(
            223,
            178,
            151,
            0.14
          );
      }


      .checkout-container {
        max-width: 1180px;
      }


      .checkout-back {
        padding: 0;

        border: 0;

        display: inline-flex;

        align-items: center;

        gap: 7px;

        background:
          transparent;

        color:
          var(--muted);

        cursor: pointer;

        font-size: 11px;

        font-weight: 650;
      }


      .checkout-back:hover {
        color:
          var(--brand);
      }


      .checkout-heading {
        max-width: 790px;

        margin:
          34px 0 42px;
      }


      .checkout-eyebrow {
        width: fit-content;

        display: inline-flex;

        align-items: center;

        gap: 6px;

        padding:
          7px 10px;

        border:
          1px solid
          #ead7db;

        border-radius:
          999px;

        background:
          rgba(
            255,
            255,
            255,
            0.72
          );

        color:
          var(--brand);

        font-size: 9px;

        font-weight: 800;

        letter-spacing:
          0.11em;
      }


      .checkout-heading h1 {
        margin:
          16px 0 11px;

        font-family:
          Georgia,
          "Times New Roman",
          serif;

        font-size:
          clamp(
            46px,
            5vw,
            62px
          );

        font-weight: 500;

        line-height: 1;

        letter-spacing:
          -0.045em;

        color:
          #43111f;
      }


      .checkout-heading h1 span {
        display: block;

        margin-top: 6px;

        color:
          #865260;
      }


      .checkout-heading > p {
        max-width: 650px;

        margin: 0;

        color:
          var(--muted);

        font-size: 14px;

        line-height: 1.7;
      }


      .checkout-heading-meta {
        display: flex;

        flex-wrap: wrap;

        gap: 14px;

        margin-top: 17px;
      }


      .checkout-heading-meta
        span {
        display: inline-flex;

        align-items: center;

        gap: 5px;

        color:
          #765d63;

        font-size: 10px;
      }


      .checkout-layout {
        display: grid;

        grid-template-columns:
          minmax(0, 1fr)
          340px;

        gap: 27px;

        align-items: start;
      }


      .checkout-main {
        min-width: 0;

        display: grid;

        gap: 19px;
      }


      .checkout-validation-shell,
      .checkout-products,
      .checkout-summary-shell,
      .checkout-payment-card {
        border:
          1px solid
          #eadbd8;

        border-radius:
          18px;

        background:
          rgba(
            255,
            255,
            255,
            0.91
          );

        box-shadow:
          0 16px 45px
          rgba(
            65,
            32,
            39,
            0.05
          );
      }


      .checkout-validation-shell {
        overflow: hidden;

        padding:
          22px;
      }


      .checkout-section-intro {
        display: flex;

        align-items:
          flex-start;

        justify-content:
          space-between;

        gap: 20px;

        margin-bottom:
          15px;
      }


      .checkout-section-intro
        span,
      .checkout-products-head
        > div:first-child
        > span,
      .checkout-sidebar-heading
        > span {
        color:
          var(--brand);

        font-size: 9px;

        font-weight: 800;

        letter-spacing:
          0.11em;
      }


      .checkout-section-intro h2,
      .checkout-products-head h2,
      .checkout-sidebar-heading h2 {
        margin:
          5px 0 0;

        font-family:
          Georgia,
          "Times New Roman",
          serif;

        color:
          #43111f;

        font-size: 25px;

        font-weight: 500;
      }


      .checkout-section-icon {
        width: 38px;
        height: 38px;

        flex-shrink: 0;

        display: grid;

        place-items: center;

        border-radius:
          11px;

        background:
          var(--brand-soft);

        color:
          var(--brand);
      }


      .checkout-recovery-action {
        display: flex;
      }


      .checkout-products {
        padding: 24px;
      }


      .checkout-products-head {
        display: flex;

        align-items:
          flex-start;

        justify-content:
          space-between;

        gap: 20px;

        margin-bottom: 18px;
      }


      .checkout-products-head h2 {
        font-size: 27px;
      }


      .checkout-products-head p {
        margin:
          5px 0 0;

        color:
          var(--muted);

        font-size: 10px;
      }


      .checkout-item-count {
        min-width: 70px;

        padding:
          9px 11px;

        border:
          1px solid
          #eadbd8;

        border-radius:
          10px;

        background:
          #fffdfb;

        text-align: center;
      }


      .checkout-item-count strong {
        display: block;

        font-family:
          Georgia,
          "Times New Roman",
          serif;

        color:
          var(--brand);

        font-size: 20px;

        font-weight: 500;
      }


      .checkout-item-count span {
        display: block;

        color:
          var(--muted);

        font-size: 8px;
      }


      .checkout-product-list {
        display: grid;

        gap: 12px;
      }


      .checkout-trust {
        display: flex;

        gap: 10px;

        padding: 16px;

        border:
          1px solid
          #dfcfd3;

        border-radius:
          14px;

        background:
          #f8eff1;
      }


      .checkout-trust-icon {
        width: 35px;
        height: 35px;

        flex-shrink: 0;

        display: grid;

        place-items: center;

        border-radius:
          10px;

        background:
          #fffdfb;

        color:
          var(--brand);
      }


      .checkout-trust strong {
        display: block;

        color:
          #5d2a3a;

        font-family:
          Georgia,
          "Times New Roman",
          serif;

        font-size: 15px;

        font-weight: 500;
      }


      .checkout-trust p {
        margin:
          4px 0 0;

        color:
          var(--muted);

        font-size: 9px;

        line-height: 1.55;
      }


      .checkout-sidebar {
        position: sticky;

        top: 92px;

        display: grid;

        gap: 15px;
      }


      .checkout-summary-shell {
        padding: 21px;
      }


      .checkout-sidebar-heading h2 {
        margin-bottom:
          13px;

        font-size: 22px;
      }


      .checkout-summary-shell
        .oc-card {
        padding: 0 !important;

        border: 0 !important;

        border-radius: 0 !important;

        background:
          transparent !important;

        box-shadow:
          none !important;
      }


      .checkout-payment-card {
        padding: 21px;
      }


      .checkout-payment-head {
        display: flex;

        align-items: center;

        gap: 10px;

        padding-bottom:
          15px;

        border-bottom:
          1px solid
          #eee1de;
      }


      .checkout-payment-icon {
        width: 36px;
        height: 36px;

        flex-shrink: 0;

        display: grid;

        place-items: center;

        border-radius:
          10px;

        background:
          var(--brand-soft);

        color:
          var(--brand);
      }


      .checkout-payment-head span {
        display: block;

        color:
          var(--brand);

        font-size: 8px;

        font-weight: 800;

        letter-spacing:
          0.1em;
      }


      .checkout-payment-head h3 {
        margin:
          3px 0 0;

        color:
          #43111f;

        font-family:
          Georgia,
          "Times New Roman",
          serif;

        font-size: 20px;

        font-weight: 500;
      }


      .checkout-approval-line {
        display: flex;

        justify-content:
          space-between;

        gap: 15px;

        padding:
          11px 0;

        border-bottom:
          1px solid
          #eee1de;

        font-size: 10px;
      }


      .checkout-approval-line
        span {
        color:
          var(--muted);
      }


      .checkout-approval-line
        strong {
        color:
          #4f343b;

        text-transform:
          capitalize;
      }


      .checkout-approved {
        color:
          var(--success) !important;
      }


      .checkout-payment-total {
        margin-top:
          16px;

        padding: 15px;

        border:
          1px solid
          #e4d1d6;

        border-radius:
          11px;

        background:
          linear-gradient(
            145deg,
            #fff8f9,
            #f8edef
          );
      }


      .checkout-payment-total
        > span {
        display: block;

        color:
          var(--muted);

        font-size: 8px;

        font-weight: 800;

        letter-spacing:
          0.09em;
      }


      .checkout-payment-total
        strong {
        display: block;

        margin-top: 5px;

        color:
          var(--brand);

        font-family:
          Georgia,
          "Times New Roman",
          serif;

        font-size: 30px;

        font-weight: 500;
      }


      .checkout-payment-total
        small {
        display: block;

        margin-top: 4px;

        color:
          var(--muted);

        font-size: 8px;
      }


      .checkout-payment-card
        button {
        width: 100%;

        margin-top: 16px;
      }


      .checkout-payment-security {
        display: flex;

        align-items: center;

        justify-content:
          center;

        gap: 5px;

        margin-top: 11px;

        color:
          #7a676c;

        font-size: 8px;

        text-align: center;
      }


      .checkout-payment-security
        svg {
        color:
          var(--brand);
      }


      .checkout-test-note {
        margin:
          7px 0 0;

        text-align:
          center;

        color:
          #a08d92;

        font-size: 7px;

        line-height: 1.4;
      }


      .checkout-security-note {
        display: flex;

        gap: 9px;

        padding: 14px;

        border:
          1px solid
          #e5d9d5;

        border-radius:
          13px;

        background:
          #f8f3ef;

        color:
          var(--brand);
      }


      .checkout-security-note
        > svg {
        flex-shrink: 0;

        margin-top: 1px;
      }


      .checkout-security-note
        strong {
        display: block;

        font-size: 10px;
      }


      .checkout-security-note
        p {
        margin:
          3px 0 0;

        color:
          var(--muted);

        font-size: 8px;

        line-height: 1.5;
      }


      .checkout-empty {
        min-height:
          calc(
            100vh - 70px
          );

        display: grid;

        place-items: center;

        padding: 30px;

        background:
          #fbf6f3;
      }


      .checkout-empty-card {
        width: 100%;

        max-width: 510px;

        padding:
          43px 34px;

        border:
          1px solid
          #eadad7;

        border-radius:
          20px;

        background:
          white;

        text-align: center;

        box-shadow:
          0 20px 60px
          rgba(
            70,
            34,
            43,
            0.07
          );
      }


      .checkout-empty-icon {
        width: 48px;
        height: 48px;

        margin:
          0 auto 14px;

        display: grid;

        place-items: center;

        border-radius:
          999px;

        background:
          var(--brand-soft);

        color:
          var(--brand);
      }


      .checkout-empty-card
        > span {
        color:
          var(--brand);

        font-size: 9px;

        font-weight: 800;

        letter-spacing:
          0.1em;
      }


      .checkout-empty-card h1 {
        margin:
          10px 0 9px;

        color:
          #43111f;

        font-family:
          Georgia,
          "Times New Roman",
          serif;

        font-weight: 500;
      }


      .checkout-empty-card p {
        max-width: 370px;

        margin:
          0 auto;

        color:
          var(--muted);

        font-size: 11px;

        line-height: 1.6;
      }


      .checkout-empty-card button {
        min-height: 44px;

        margin-top: 20px;

        padding:
          0 17px;

        border: 0;

        border-radius:
          10px;

        background:
          var(--brand);

        color: white;

        cursor: pointer;

        font-weight: 700;
      }


      @media (
        max-width: 880px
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
          padding:
            30px 0 120px;
        }

        .checkout-heading {
          margin:
            28px 0 32px;
        }

        .checkout-heading h1 {
          font-size: 40px;
        }

        .checkout-validation-shell,
        .checkout-products,
        .checkout-summary-shell,
        .checkout-payment-card {
          padding: 17px;
        }

        .checkout-products-head {
          flex-direction:
            column;

          gap: 10px;
        }

        .checkout-item-count {
          display: flex;

          align-items:
            baseline;

          gap: 5px;

          min-width: 0;

          text-align: left;
        }

        .checkout-item-count
          strong {
          font-size: 18px;
        }

        .checkout-payment-card
          button {
          position: fixed;

          left: 12px;
          bottom: 12px;

          z-index: 45;

          width:
            calc(
              100% - 24px
            );

          margin: 0;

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