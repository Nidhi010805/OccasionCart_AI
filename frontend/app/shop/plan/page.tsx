"use client";

import { useRouter } from "next/navigation";

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock3,
  Gem,
  Palette,
  Shirt,
  Sparkles,
  Wallet,
} from "lucide-react";

import {
  CompleteLook,
} from "@/components/products/complete-look";

import {
  useShoppingStore,
} from "@/store/shopping-store";

import {
  formatINR,
} from "@/lib/utils/currency";


export default function PlanPage() {
  const router = useRouter();

  const {
    intent,
    plan,
    cart,
  } = useShoppingStore();


  if (!cart) {
    return (
      <main className="plan-empty">
        <div className="plan-empty-card">
          <div className="plan-empty-icon">
            <Sparkles size={24} />
          </div>

          <span>
            NO ACTIVE LOOK
          </span>

          <h1>
            Let&apos;s build your
            occasion look first.
          </h1>

          <p>
            Tell OccasionCart about your
            event, budget and preferences.
            The AI will create a catalog-backed
            shopping plan for you.
          </p>

          <button
            onClick={() =>
              router.push("/shop")
            }
          >
            Build My Look
            <ArrowRight size={16} />
          </button>
        </div>

        <PlanStyles />
      </main>
    );
  }


  const categories = [
    ...new Set(
      cart.items.map(
        (item) =>
          item.category
      )
    ),
  ];

  const spentPercent =
    cart.budget_paise > 0
      ? Math.min(
          100,
          Math.round(
            (
              cart.total_paise /
              cart.budget_paise
            ) * 100
          )
        )
      : 0;


  return (
    <main className="plan-page">
      <div className="plan-glow plan-glow-left" />
      <div className="plan-glow plan-glow-right" />

      <div className="oc-container plan-container">
        <button
          className="plan-back"
          onClick={() =>
            router.push("/shop")
          }
        >
          <ArrowLeft size={15} />
          Edit my request
        </button>


        <section className="plan-hero">
          <div className="plan-eyebrow">
            <Sparkles size={13} />
            YOUR AI-CURATED LOOK
          </div>

          <h1>
            Your look,
            <span> thoughtfully planned.</span>
          </h1>

          <p>
            OccasionCart matched your
            occasion, style and budget
            with real products from the
            merchant catalog.
          </p>

          <div className="plan-hero-meta">
            <span>
              <CheckCircle2 size={13} />
              Catalog-backed
            </span>

            <span>
              <Wallet size={13} />
              Budget-aware
            </span>

            <span>
              <Sparkles size={13} />
              AI-curated
            </span>
          </div>
        </section>


        <div className="plan-layout">
          <section className="plan-main">
            <div className="plan-intent-card">
              <div className="plan-intent-head">
                <div>
                  <span>
                    YOUR OCCASION
                  </span>

                  <h2>
                    What we understood
                  </h2>
                </div>

                <div className="plan-intent-ai">
                  <Sparkles size={16} />
                </div>
              </div>

              <div className="plan-intent-grid">
                <PlanDetail
                  icon={
                    <Sparkles size={15} />
                  }
                  label="Occasion"
                  value={
                    intent?.occasion ??
                    "Not specified"
                  }
                />

                <PlanDetail
                  icon={
                    <Clock3 size={15} />
                  }
                  label="Event time"
                  value={
                    intent?.event_time ??
                    "Not specified"
                  }
                />

                <PlanDetail
                  icon={
                    <Shirt size={15} />
                  }
                  label="Existing outfit"
                  value={
                    intent?.existing_outfit_type
                      ? [
                          intent.existing_outfit_color,
                          intent.existing_outfit_type,
                        ]
                          .filter(Boolean)
                          .join(" ")
                      : "None specified"
                  }
                />

                <PlanDetail
                  icon={
                    <Palette size={15} />
                  }
                  label="Style"
                  value={
                    intent?.style_preferences?.length
                      ? intent.style_preferences.join(
                          ", "
                        )
                      : "Flexible"
                  }
                />
              </div>

              {intent?.priority_categories?.length ? (
                <div className="plan-priority-row">
                  <strong>
                    Spend more on
                  </strong>

                  <div>
                    {intent.priority_categories.map(
                      (category) => (
                        <span
                          key={category}
                        >
                          {category}
                        </span>
                      )
                    )}
                  </div>
                </div>
              ) : null}
            </div>


            <div className="plan-section-heading">
              <div>
                <span>
                  COMPLETE LOOK
                </span>

                <h2>
                  Selected pieces &
                  alternatives
                </h2>

                <p>
                  Your selected products
                  are ready for the cart.
                  Extra catalog options
                  are shown below for
                  comparison.
                </p>
              </div>

              <div className="plan-piece-count">
                <strong>
                  {cart.items.length}
                </strong>

                <span>
                  curated{" "}
                  {cart.items.length === 1
                    ? "piece"
                    : "pieces"}
                </span>
              </div>
            </div>


            {plan && (
              <CompleteLook
                plan={plan}
              />
            )}
          </section>


          <aside className="plan-summary-wrap">
            <div className="plan-summary">
              <div className="plan-summary-head">
                <div>
                  <span>
                    YOUR BUDGET
                  </span>

                  <h2>
                    Look allocation
                  </h2>
                </div>

                <Wallet
                  size={19}
                />
              </div>


              <div className="plan-budget-main">
                <span>
                  Current look
                </span>

                <strong>
                  {formatINR(
                    cart.total_paise
                  )}
                </strong>

                <small>
                  of{" "}
                  {formatINR(
                    cart.budget_paise
                  )}
                </small>
              </div>


              <div className="plan-budget-meter">
                <div
                  style={{
                    width: `${spentPercent}%`,
                  }}
                />
              </div>

              <div className="plan-budget-percent">
                <span>
                  {spentPercent}% used
                </span>

                <span>
                  {100 - spentPercent}%
                  available
                </span>
              </div>


              <div className="plan-summary-stats">
                <div>
                  <span>
                    Your budget
                  </span>

                  <strong>
                    {formatINR(
                      cart.budget_paise
                    )}
                  </strong>
                </div>

                <div>
                  <span>
                    Remaining
                  </span>

                  <strong className="plan-remaining">
                    {formatINR(
                      cart.remaining_paise
                    )}
                  </strong>
                </div>
              </div>


              <div
                className={`plan-budget-status ${
                  cart.within_budget
                    ? "plan-budget-safe"
                    : "plan-budget-warning"
                }`}
              >
                <CheckCircle2
                  size={18}
                />

                <div>
                  <strong>
                    {cart.within_budget
                      ? "Within your budget"
                      : "Budget needs attention"}
                  </strong>

                  <p>
                    Product prices are
                    controlled by the
                    merchant catalog,
                    not generated by AI.
                  </p>
                </div>
              </div>


              <div className="plan-summary-divider" />


              <div className="plan-summary-label">
                INCLUDED CATEGORIES
              </div>

              <div className="plan-categories">
                {categories.map(
                  (category) => (
                    <span
                      key={category}
                    >
                      <Gem size={11} />
                      {category}
                    </span>
                  )
                )}
              </div>


              <button
                className="plan-review"
                onClick={() =>
                  router.push(
                    "/shop/cart"
                  )
                }
              >
                Review My Cart
                <ArrowRight
                  size={16}
                />
              </button>

              <p className="plan-review-note">
                You can still refine
                products before approval.
              </p>
            </div>
          </aside>
        </div>
      </div>

      <PlanStyles />
    </main>
  );
}


function PlanDetail({
  icon,
  label,
  value,
}: {
  icon:
    React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="plan-detail">
      <div className="plan-detail-icon">
        {icon}
      </div>

      <div>
        <span>
          {label}
        </span>

        <strong>
          {value}
        </strong>
      </div>
    </div>
  );
}


function PlanStyles() {
  return (
    <style jsx global>{`
      .plan-page {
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


      .plan-glow {
        position: absolute;

        z-index: -1;

        border-radius:
          999px;

        filter:
          blur(100px);

        pointer-events: none;
      }


      .plan-glow-left {
        width: 380px;
        height: 380px;

        top: 160px;
        left: -190px;

        background:
          rgba(
            112,
            38,
            58,
            0.08
          );
      }


      .plan-glow-right {
        width: 330px;
        height: 330px;

        top: 520px;
        right: -180px;

        background:
          rgba(
            223,
            178,
            151,
            0.14
          );
      }


      .plan-container {
        max-width:
          1180px;
      }


      .plan-back {
        padding: 0;

        border: 0;

        display:
          inline-flex;

        align-items:
          center;

        gap: 7px;

        background:
          transparent;

        color:
          var(--muted);

        cursor: pointer;

        font-size: 11px;
        font-weight: 650;
      }


      .plan-back:hover {
        color:
          var(--brand);
      }


      .plan-hero {
        max-width: 780px;

        margin:
          35px 0 42px;
      }


      .plan-eyebrow {
        width: fit-content;

        display:
          inline-flex;

        align-items:
          center;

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


      .plan-hero h1 {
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
            64px
          );

        font-weight: 500;

        line-height: 1;

        letter-spacing:
          -0.045em;

        color: #43111f;
      }


      .plan-hero h1 span {
        color:
          #865260;
      }


      .plan-hero > p {
        max-width: 650px;

        margin: 0;

        color:
          var(--muted);

        font-size: 14px;
        line-height: 1.7;
      }


      .plan-hero-meta {
        display: flex;
        flex-wrap: wrap;

        gap: 14px;

        margin-top:
          17px;
      }


      .plan-hero-meta span {
        display:
          inline-flex;

        align-items:
          center;

        gap: 5px;

        color:
          #765d63;

        font-size: 10px;
      }


      .plan-layout {
        display: grid;

        grid-template-columns:
          minmax(0, 1fr)
          325px;

        gap: 27px;

        align-items:
          start;
      }


      .plan-main {
        min-width: 0;

        display: grid;

        gap: 32px;
      }


      .plan-intent-card {
        padding: 25px;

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
            0.86
          );

        box-shadow:
          0 14px 40px
          rgba(
            65,
            32,
            39,
            0.045
          );
      }


      .plan-intent-head {
        display: flex;

        justify-content:
          space-between;

        align-items:
          flex-start;

        gap: 20px;
      }


      .plan-intent-head
        > div:first-child
        > span {
        color:
          var(--brand);

        font-size: 9px;
        font-weight: 800;

        letter-spacing:
          0.11em;
      }


      .plan-intent-head h2 {
        margin:
          5px 0 0;

        font-family:
          Georgia,
          "Times New Roman",
          serif;

        font-size: 25px;
        font-weight: 500;

        color:
          #43111f;
      }


      .plan-intent-ai {
        width: 38px;
        height: 38px;

        display: grid;

        place-items:
          center;

        border-radius:
          11px;

        background:
          var(--brand-soft);

        color:
          var(--brand);
      }


      .plan-intent-grid {
        display: grid;

        grid-template-columns:
          repeat(
            2,
            minmax(0, 1fr)
          );

        gap: 12px;

        margin-top:
          20px;
      }


      .plan-detail {
        display: flex;

        gap: 11px;

        align-items:
          center;

        padding:
          13px;

        border:
          1px solid
          #eee1de;

        border-radius:
          12px;

        background:
          #fffdfb;
      }


      .plan-detail-icon {
        width: 32px;
        height: 32px;

        flex-shrink: 0;

        display: grid;

        place-items:
          center;

        border-radius:
          9px;

        background:
          #f8eff0;

        color:
          var(--brand);
      }


      .plan-detail
        > div:last-child {
        min-width: 0;

        display: grid;

        gap: 3px;
      }


      .plan-detail span {
        color:
          var(--muted);

        font-size: 9px;
      }


      .plan-detail strong {
        overflow: hidden;

        text-overflow:
          ellipsis;

        color:
          #4f3139;

        font-size: 12px;

        text-transform:
          capitalize;
      }


      .plan-priority-row {
        display: flex;
        align-items: center;

        gap: 12px;

        margin-top:
          16px;

        padding-top:
          15px;

        border-top:
          1px solid
          #eee1de;
      }


      .plan-priority-row
        > strong {
        color:
          var(--muted);

        font-size: 10px;
      }


      .plan-priority-row
        > div {
        display: flex;
        flex-wrap: wrap;

        gap: 6px;
      }


      .plan-priority-row span {
        padding:
          5px 8px;

        border-radius:
          999px;

        background:
          #f7e9ec;

        color:
          var(--brand);

        font-size: 9px;
        font-weight: 700;
      }


      .plan-section-heading {
        display: flex;

        justify-content:
          space-between;

        align-items:
          flex-end;

        gap: 20px;
      }


      .plan-section-heading
        > div:first-child {
        max-width: 610px;
      }


      .plan-section-heading
        > div:first-child
        > span {
        color:
          var(--brand);

        font-size: 9px;
        font-weight: 800;

        letter-spacing:
          0.11em;
      }


      .plan-section-heading h2 {
        margin:
          6px 0 6px;

        font-family:
          Georgia,
          "Times New Roman",
          serif;

        font-size: 29px;

        font-weight: 500;

        color:
          #43111f;
      }


      .plan-section-heading p {
        margin: 0;

        color:
          var(--muted);

        font-size: 12px;

        line-height: 1.6;
      }


      .plan-piece-count {
        min-width: 88px;

        padding:
          10px 12px;

        border:
          1px solid
          #e7d5d8;

        border-radius:
          11px;

        background:
          #fffdfb;

        text-align: center;
      }


      .plan-piece-count
        strong {
        display: block;

        font-family:
          Georgia,
          "Times New Roman",
          serif;

        font-size: 24px;

        color:
          var(--brand);
      }


      .plan-piece-count
        span {
        display: block;

        margin-top: 2px;

        color:
          var(--muted);

        font-size: 8px;
      }


      .plan-summary-wrap {
        position: sticky;

        top: 92px;
      }


      .plan-summary {
        padding: 23px;

        border:
          1px solid
          #e7d7d4;

        border-radius:
          18px;

        background:
          rgba(
            255,
            255,
            255,
            0.92
          );

        box-shadow:
          0 18px 50px
          rgba(
            66,
            32,
            40,
            0.07
          );
      }


      .plan-summary-head {
        display: flex;

        justify-content:
          space-between;

        align-items:
          center;

        gap: 15px;

        color:
          var(--brand);
      }


      .plan-summary-head span {
        display: block;

        color:
          var(--muted);

        font-size: 9px;

        font-weight: 800;

        letter-spacing:
          0.11em;
      }


      .plan-summary-head h2 {
        margin:
          4px 0 0;

        font-family:
          Georgia,
          "Times New Roman",
          serif;

        font-size: 21px;
        font-weight: 500;

        color:
          #43111f;
      }


      .plan-budget-main {
        margin-top:
          21px;
      }


      .plan-budget-main
        > span {
        display: block;

        color:
          var(--muted);

        font-size: 10px;
      }


      .plan-budget-main strong {
        display: block;

        margin-top:
          3px;

        font-family:
          Georgia,
          "Times New Roman",
          serif;

        font-size: 35px;

        font-weight: 500;

        color:
          #43111f;
      }


      .plan-budget-main small {
        display: block;

        margin-top: 3px;

        color:
          var(--muted);

        font-size: 10px;
      }


      .plan-budget-meter {
        width: 100%;
        height: 7px;

        overflow: hidden;

        margin-top: 16px;

        border-radius:
          999px;

        background:
          #efe4e1;
      }


      .plan-budget-meter
        > div {
        height: 100%;

        border-radius:
          999px;

        background:
          linear-gradient(
            90deg,
            #8b304b,
            #5b1429
          );
      }


      .plan-budget-percent {
        display: flex;

        justify-content:
          space-between;

        gap: 10px;

        margin-top: 7px;

        color:
          var(--muted);

        font-size: 8px;
      }


      .plan-summary-stats {
        display: grid;

        grid-template-columns:
          repeat(
            2,
            minmax(0, 1fr)
          );

        gap: 9px;

        margin-top:
          18px;
      }


      .plan-summary-stats
        > div {
        padding: 11px;

        border:
          1px solid
          #eee2df;

        border-radius:
          10px;

        background:
          #fffdfb;
      }


      .plan-summary-stats span {
        display: block;

        color:
          var(--muted);

        font-size: 8px;
      }


      .plan-summary-stats
        strong {
        display: block;

        margin-top:
          4px;

        font-size: 12px;
      }


      .plan-remaining {
        color:
          var(--success);
      }


      .plan-budget-status {
        display: flex;

        gap: 9px;

        margin-top: 14px;

        padding: 12px;

        border-radius:
          11px;
      }


      .plan-budget-safe {
        background:
          #edf6ef;

        color:
          #347249;
      }


      .plan-budget-warning {
        background:
          #fff2ee;

        color:
          #a24b3f;
      }


      .plan-budget-status
        > svg {
        flex-shrink: 0;

        margin-top: 1px;
      }


      .plan-budget-status
        strong {
        display: block;

        font-size: 10px;
      }


      .plan-budget-status p {
        margin:
          3px 0 0;

        color:
          var(--muted);

        font-size: 8px;
        line-height: 1.5;
      }


      .plan-summary-divider {
        height: 1px;

        margin:
          18px 0;

        background:
          #eee2df;
      }


      .plan-summary-label {
        color:
          var(--muted);

        font-size: 8px;
        font-weight: 800;

        letter-spacing:
          0.1em;
      }


      .plan-categories {
        display: flex;

        flex-wrap: wrap;

        gap: 6px;

        margin-top:
          9px;
      }


      .plan-categories span {
        display:
          inline-flex;

        align-items:
          center;

        gap: 4px;

        padding:
          5px 7px;

        border:
          1px solid
          #eadbd8;

        border-radius:
          999px;

        color:
          #72555d;

        background:
          #fffdfb;

        font-size: 8px;
      }


      .plan-review {
        width: 100%;

        min-height: 48px;

        margin-top:
          19px;

        padding:
          0 16px;

        border: 0;

        border-radius:
          11px;

        display: flex;

        align-items:
          center;

        justify-content:
          center;

        gap: 7px;

        background:
          linear-gradient(
            135deg,
            #701e38,
            #521326
          );

        color: white;

        cursor: pointer;

        font-size: 12px;
        font-weight: 750;

        box-shadow:
          0 10px 24px
          rgba(
            91,
            20,
            42,
            0.16
          );

        transition:
          transform
            150ms ease,
          box-shadow
            150ms ease;
      }


      .plan-review:hover {
        transform:
          translateY(-1px);

        box-shadow:
          0 13px 29px
          rgba(
            91,
            20,
            42,
            0.21
          );
      }


      .plan-review-note {
        margin:
          8px 0 0;

        text-align:
          center;

        color:
          var(--muted);

        font-size: 8px;
      }


      .plan-empty {
        min-height:
          calc(
            100vh - 70px
          );

        padding: 30px;

        display: grid;

        place-items:
          center;

        background:
          #fbf6f3;
      }


      .plan-empty-card {
        width: 100%;

        max-width: 520px;

        padding:
          44px 35px;

        border:
          1px solid
          #eadad7;

        border-radius:
          20px;

        background:
          white;

        text-align:
          center;

        box-shadow:
          0 20px 60px
          rgba(
            70,
            34,
            43,
            0.07
          );
      }


      .plan-empty-icon {
        width: 48px;
        height: 48px;

        margin:
          0 auto 14px;

        display: grid;

        place-items:
          center;

        border-radius:
          999px;

        background:
          var(--brand-soft);

        color:
          var(--brand);
      }


      .plan-empty-card
        > span {
        color:
          var(--brand);

        font-size: 9px;
        font-weight: 800;

        letter-spacing:
          0.11em;
      }


      .plan-empty-card h1 {
        margin:
          10px 0 9px;

        font-family:
          Georgia,
          "Times New Roman",
          serif;

        color:
          #43111f;
      }


      .plan-empty-card p {
        margin:
          0 auto;

        max-width: 390px;

        color:
          var(--muted);

        font-size: 12px;

        line-height: 1.6;
      }


      .plan-empty-card button {
        min-height: 45px;

        margin-top:
          20px;

        padding:
          0 16px;

        border: 0;

        border-radius:
          10px;

        display:
          inline-flex;

        align-items:
          center;

        gap: 7px;

        background:
          var(--brand);

        color: white;

        cursor: pointer;

        font-weight: 700;
      }


      @media (
        max-width: 900px
      ) {
        .plan-layout {
          grid-template-columns:
            1fr;
        }

        .plan-summary-wrap {
          position: static;
        }
      }


      @media (
        max-width: 650px
      ) {
        .plan-page {
          padding:
            30px 0 85px;
        }

        .plan-hero {
          margin:
            28px 0 32px;
        }

        .plan-hero h1 {
          font-size: 40px;
        }

        .plan-intent-grid {
          grid-template-columns:
            1fr;
        }

        .plan-section-heading {
          align-items:
            flex-start;

          flex-direction:
            column;
        }

        .plan-piece-count {
          min-width: 0;

          display: flex;

          align-items:
            baseline;

          gap: 6px;

          text-align: left;
        }

        .plan-piece-count
          strong {
          font-size: 20px;
        }

        .plan-summary-stats {
          grid-template-columns:
            1fr;
        }
      }
    `}</style>
  );
}