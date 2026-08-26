"use client";

import { useRouter } from "next/navigation";

import {
  ArrowRight,
  Check,
  CheckCircle2,
  LockKeyhole,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import {
  formatINR,
} from "@/lib/utils/currency";

import {
  useShoppingStore,
} from "@/store/shopping-store";

export default function SuccessPage() {
  const router = useRouter();

  const {
    cart,
    payment,
    reset,
  } = useShoppingStore();

  if (!payment) {
    return (
      <main className="success-empty">
        <div className="oc-card success-empty-card">
          <h1>
            No completed payment
          </h1>

          <p>
            A verified payment will appear
            here after checkout.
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

        <SuccessStyles />
      </main>
    );
  }

  function shopAgain() {
    reset();

    router.push(
      "/shop"
    );
  }

  return (
    <main className="success-page">
      <div className="success-shell">
        <div className="success-icon">
          <Check size={34} />
        </div>

        <div className="oc-chip">
          <ShieldCheck
            size={14}
            color="var(--success)"
          />
          Payment verified
        </div>

        <h1>
          Your look is confirmed.
        </h1>

        <p className="success-lead">
          Razorpay returned the payment and
          OccasionCart verified its signature
          on the backend before marking this
          order as paid.
        </p>

        <div className="oc-card success-order">
          <div className="success-order-top">
            <div>
              <span>
                PAYMENT STATUS
              </span>

              <strong>
                <CheckCircle2
                  size={16}
                />
                {payment.order_status}
              </strong>
            </div>

            <div>
              <span>
                AMOUNT PAID
              </span>

              <strong className="success-amount">
                {formatINR(
                  payment.amount_paise
                )}
              </strong>
            </div>
          </div>

          <div className="success-details">
            <SuccessRow
              label="Local order"
              value={
                payment.local_order_id
              }
            />

            <SuccessRow
              label="Razorpay order"
              value={
                payment.razorpay_order_id
              }
            />

            <SuccessRow
              label="Payment ID"
              value={
                payment.razorpay_payment_id
              }
            />

            <SuccessRow
              label="Currency"
              value={
                payment.currency
              }
            />

            {cart && (
              <SuccessRow
                label="Final cart version"
                value={`#${cart.cart_version}`}
              />
            )}
          </div>

          <div className="success-security">
            <LockKeyhole
              size={19}
            />

            <div>
              <strong>
                Server-side verified
              </strong>

              <p>
                Payment success is based on
                backend signature verification,
                not only the browser callback.
              </p>
            </div>
          </div>
        </div>

        <div className="success-next">
          <button
            className="oc-button-primary"
            onClick={
              shopAgain
            }
          >
            <Sparkles
              size={16}
            />
            Build Another Look
          </button>

          <button
            className="oc-button-secondary"
            onClick={() =>
              router.push(
                "/merchant"
              )
            }
          >
            View Merchant Dashboard
            <ArrowRight
              size={15}
            />
          </button>
        </div>

        <div className="success-flow">
          <FlowStep
            label="Cart approved"
          />

          <FlowLine />

          <FlowStep
            label="Validated"
          />

          <FlowLine />

          <FlowStep
            label="Paid"
          />

          <FlowLine />

          <FlowStep
            label="Verified"
          />
        </div>

        <button
          className="success-reset"
          onClick={shopAgain}
        >
          <RotateCcw
            size={13}
          />
          Clear shopping session
        </button>
      </div>

      <SuccessStyles />
    </main>
  );
}

function SuccessRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="success-row">
      <span>
        {label}
      </span>

      <strong title={value}>
        {value}
      </strong>
    </div>
  );
}

function FlowStep({
  label,
}: {
  label: string;
}) {
  return (
    <div className="success-flow-step">
      <span>
        ✓
      </span>

      {label}
    </div>
  );
}

function FlowLine() {
  return (
    <div className="success-flow-line" />
  );
}

function SuccessStyles() {
  return (
    <style jsx global>{`
      .success-page {
        min-height: 780px;
        padding: 65px 20px 100px;
      }

      .success-shell {
        max-width: 760px;
        margin: auto;
        text-align: center;
      }

      .success-icon {
        width: 76px;
        height: 76px;
        border-radius: 999px;
        display: grid;
        place-items: center;
        margin: 0 auto 18px;
        background: #e7f5eb;
        color: var(--success);
        border:
          1px solid #c4e2cd;
      }

      .success-shell h1 {
        font-size: clamp(
          44px,
          6vw,
          64px
        );
        letter-spacing: -0.04em;
        margin: 17px 0 12px;
      }

      .success-lead {
        max-width: 590px;
        margin: 0 auto 30px;
        color: var(--muted);
        line-height: 1.7;
      }

      .success-order {
        text-align: left;
        padding: 26px;
      }

      .success-order-top {
        display: flex;
        justify-content:
          space-between;
        align-items: flex-end;
        gap: 25px;
        padding-bottom: 20px;
        border-bottom:
          1px solid
          var(--border);
      }

      .success-order-top span {
        display: block;
        color: var(--muted);
        font-size: 10px;
        font-weight: 800;
        letter-spacing: 0.11em;
        margin-bottom: 6px;
      }

      .success-order-top strong {
        display: flex;
        align-items: center;
        gap: 6px;
        color: var(--success);
      }

      .success-amount {
        font-family:
          Georgia,
          "Times New Roman",
          serif;
        font-size: 31px;
        color:
          var(--brand) !important;
      }

      .success-details {
        padding: 8px 0;
      }

      .success-row {
        display: grid;
        grid-template-columns:
          145px
          minmax(0, 1fr);
        gap: 20px;
        padding: 10px 0;
        font-size: 13px;
      }

      .success-row span {
        color: var(--muted);
      }

      .success-row strong {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .success-security {
        margin-top: 13px;
        padding: 14px;
        border-radius: 12px;
        display: flex;
        gap: 10px;
        background:
          var(--brand-soft);
        color: var(--brand);
      }

      .success-security p {
        color: var(--muted);
        margin: 4px 0 0;
        line-height: 1.55;
        font-size: 12px;
      }

      .success-next {
        display: flex;
        justify-content: center;
        gap: 10px;
        flex-wrap: wrap;
        margin-top: 25px;
      }

      .success-flow {
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 40px auto 0;
        max-width: 650px;
      }

      .success-flow-step {
        display: grid;
        justify-items: center;
        gap: 6px;
        font-size: 11px;
        color: var(--muted);
        min-width: 80px;
      }

      .success-flow-step span {
        width: 28px;
        height: 28px;
        border-radius: 999px;
        display: grid;
        place-items: center;
        color: white;
        background:
          var(--success);
      }

      .success-flow-line {
        height: 1px;
        background:
          #bbd9c3;
        flex: 1;
        min-width: 20px;
        margin-bottom: 18px;
      }

      .success-reset {
        margin-top: 25px;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        border: 0;
        background: transparent;
        color: var(--muted);
        cursor: pointer;
        font-size: 12px;
      }

      .success-empty {
        min-height: 650px;
        display: grid;
        place-items: center;
        padding: 30px;
      }

      .success-empty-card {
        padding: 35px;
        text-align: center;
        max-width: 500px;
      }

      .success-empty-card p {
        color: var(--muted);
      }

      @media (
        max-width: 600px
      ) {
        .success-page {
          padding-top: 40px;
        }

        .success-order {
          padding: 18px;
        }

        .success-order-top {
          align-items:
            flex-start;
          flex-direction:
            column;
        }

        .success-row {
          grid-template-columns:
            1fr;
          gap: 3px;
        }

        .success-flow {
          overflow-x: auto;
          justify-content:
            flex-start;
          padding-bottom: 10px;
        }

        .success-flow-line {
          min-width: 30px;
        }

        .success-shell h1 {
          font-size: 42px;
        }

        .success-next {
          display: grid;
        }
      }
    `}</style>
  );
}