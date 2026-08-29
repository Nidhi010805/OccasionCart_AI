"use client";

import { useRouter } from "next/navigation";
import type { ReactNode } from "react";

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock3,
  Gem,
  Palette,
  Shirt,
  ShoppingBag,
  Sparkles,
  Wallet,
} from "lucide-react";

import { CompleteLook } from "@/components/products/complete-look";
import { useShoppingStore } from "@/store/shopping-store";
import { formatINR } from "@/lib/utils/currency";

export default function PlanPage() {
  const router = useRouter();
  const { intent, plan, cart } = useShoppingStore();

  if (!cart) {
    return (
      <main className="plan-empty">
        <div className="plan-empty-card">
          <div className="plan-empty-icon">
            <Sparkles size={22} aria-hidden="true" />
          </div>

          <span className="plan-eyebrow">No look yet</span>

          <h1>Every great outfit starts with an occasion.</h1>

          <p>
            Tell us what you&apos;re dressing for, your budget, and
            anything you already own — we&apos;ll take it from there and
            build a coordinated look around it.
          </p>

          <button onClick={() => router.push("/shop")}>
            Build My Look
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>

        <PlanStyles />
      </main>
    );
  }

  const categories = [...new Set(cart.items.map((item) => item.category))];

  const spentPercent =
    cart.budget_paise > 0
      ? Math.min(100, Math.round((cart.total_paise / cart.budget_paise) * 100))
      : 0;

  return (
    <main className="plan-page">
      <div className="plan-glow plan-glow-left" aria-hidden="true" />
      <div className="plan-glow plan-glow-right" aria-hidden="true" />

      <div className="oc-container plan-container">
        <button className="plan-back" onClick={() => router.push("/shop")}>
          <ArrowLeft size={15} aria-hidden="true" />
          Edit my request
        </button>

        <section className="plan-hero">
          <span className="plan-eyebrow">Step 2 of 4 · Your look</span>

          <h1>
            Here&apos;s the look
            <span> we built around your occasion.</span>
          </h1>

          <p>
            Every piece below comes from what you told us — your
            occasion, your style, your budget — matched against real,
            in-stock products from the merchant catalog. Nothing is
            final until you say so.
          </p>

          <div className="plan-hero-meta">
            <span>
              <CheckCircle2 size={14} aria-hidden="true" />
              Real catalog products
            </span>
            <span>
              <Wallet size={14} aria-hidden="true" />
              Fits your budget
            </span>
            <span>
              <Sparkles size={14} aria-hidden="true" />
              Built around your occasion
            </span>
          </div>
        </section>

        <div className="plan-layout">
          <section className="plan-main">
            <div className="plan-intent-card">
              <div className="plan-intent-head">
                <div>
                  <span className="plan-label">
                    <span className="plan-step-dot">1</span>
                    Here&apos;s what we heard
                  </span>
                  <h2>Your occasion, in a nutshell</h2>
                </div>

                <div className="plan-intent-icon">
                  <ShoppingBag size={18} aria-hidden="true" />
                </div>
              </div>

              <div className="plan-intent-grid">
                <PlanDetail
                  icon={<Sparkles size={15} aria-hidden="true" />}
                  label="Occasion"
                  value={intent?.occasion ?? "Not specified"}
                />
                <PlanDetail
                  icon={<Clock3 size={15} aria-hidden="true" />}
                  label="Event time"
                  value={intent?.event_time ?? "Not specified"}
                />
                <PlanDetail
                  icon={<Shirt size={15} aria-hidden="true" />}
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
                  icon={<Palette size={15} aria-hidden="true" />}
                  label="Style"
                  value={
                    intent?.style_preferences?.length
                      ? intent.style_preferences.join(", ")
                      : "Flexible"
                  }
                />
              </div>

              {intent?.priority_categories?.length ? (
                <div className="plan-priority-row">
                  <strong>Spending more on</strong>
                  <div>
                    {intent.priority_categories.map((category) => (
                      <span key={category}>{category}</span>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            <div className="plan-section-heading">
              <div>
                <span className="plan-label">
                  <span className="plan-step-dot">2</span>
                  The look, put together
                </span>
                <h2>Your complete look</h2>
                <p>
                  Built from everything above. Your selected pieces are
                  ready for the cart, with a few catalog alternatives
                  alongside each one in case you&apos;d rather swap
                  something.
                </p>

                {plan?.explanation && (
                  <div className="plan-explanation">
                    <Sparkles size={14} aria-hidden="true" />
                    <span>{plan.explanation}</span>
                  </div>
                )}
              </div>

              <div className="plan-piece-count">
                <strong>{cart.items.length}</strong>
                <span>
                  curated {cart.items.length === 1 ? "piece" : "pieces"}
                </span>
              </div>
            </div>

            {plan && <CompleteLook plan={plan} />}
          </section>

          <aside className="plan-summary-wrap">
            <div className="plan-summary">
              <div className="plan-summary-head">
                <div>
                  <span className="plan-label">
                    <span className="plan-step-dot">3</span>
                    Where it stands
                  </span>
                  <h2>Your budget, mapped out</h2>
                </div>
                <Wallet size={19} aria-hidden="true" />
              </div>

              <div className="plan-budget-main">
                <span>This look costs</span>
                <strong>{formatINR(cart.total_paise)}</strong>
                <small>of your {formatINR(cart.budget_paise)} budget</small>
              </div>

              <div className="plan-budget-meter">
                <div style={{ width: `${spentPercent}%` }} />
              </div>

              <div className="plan-budget-percent">
                <span>{spentPercent}% used</span>
                <span>{100 - spentPercent}% available</span>
              </div>

              <div className="plan-summary-stats">
                <div>
                  <span>Your budget</span>
                  <strong>{formatINR(cart.budget_paise)}</strong>
                </div>
                <div>
                  <span>Remaining</span>
                  <strong className="plan-remaining">
                    {formatINR(cart.remaining_paise)}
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
                <CheckCircle2 size={18} aria-hidden="true" />
                <div>
                  <strong>
                    {cart.within_budget
                      ? "Comfortably within budget"
                      : "A little over budget"}
                  </strong>
                  <p>
                    {cart.within_budget
                      ? "Every price here is pulled straight from the merchant catalog — nothing estimated, nothing hidden."
                      : "Try swapping a piece or two below, or adjust your budget from the previous step."}
                  </p>
                </div>
              </div>

              <div className="plan-summary-divider" />

              <div className="plan-label">What&apos;s in this look</div>

              <div className="plan-categories">
                {categories.map((category) => (
                  <span key={category}>
                    <Gem size={12} aria-hidden="true" />
                    {category}
                  </span>
                ))}
              </div>

              <button
                className="plan-review"
                onClick={() => router.push("/shop/cart")}
              >
                Review &amp; Approve
                <ArrowRight size={16} aria-hidden="true" />
              </button>

              <p className="plan-review-note">
                <span className="plan-step-dot plan-step-dot-ghost">4</span>
                Last step — nothing is ordered until you approve it.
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
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="plan-detail">
      <div className="plan-detail-icon">{icon}</div>
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
    </div>
  );
}

/* =========================================
   STYLES
   Shares the same type scale, tokens and easing
   as the homepage — one consistent system.
========================================= */

function PlanStyles() {
  return (
    <style jsx global>{`
      .plan-page,
      .plan-empty {
        --ink: #241416;
        --ink-soft: #5c4a4e;
        --line: #e7dad7;
        --line-soft: #f1e6e3;
        --surface: #fffdfb;
        --radius-sm: 10px;
        --radius-md: 16px;
        --radius-lg: 22px;
        --ease: cubic-bezier(0.22, 0.61, 0.36, 1);

        color: var(--ink);
      }

      .plan-page *,
      .plan-empty * {
        box-sizing: border-box;
      }

      .plan-page :focus-visible,
      .plan-empty :focus-visible {
        outline: 2px solid var(--brand, #68172f);
        outline-offset: 3px;
        border-radius: 4px;
      }

      .plan-page h1,
      .plan-page h2,
      .plan-empty h1 {
        font-family: Georgia, "Times New Roman", serif;
        color: var(--ink);
        margin: 0;
      }

      .plan-page p,
      .plan-empty p {
        margin: 0;
        color: var(--ink-soft);
      }

      .plan-eyebrow,
      .plan-label {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        color: var(--brand, #68172f);
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.09em;
        text-transform: uppercase;
      }

      .plan-step-dot {
        width: 16px;
        height: 16px;
        flex-shrink: 0;
        display: inline-grid;
        place-items: center;
        border-radius: 999px;
        background: var(--brand, #68172f);
        color: #fff;
        font-size: 9px;
        font-weight: 800;
        letter-spacing: 0;
        text-transform: none;
      }

      .plan-step-dot-ghost {
        background: transparent;
        border: 1px solid var(--line);
        color: var(--ink-soft);
      }

      /* ---------- Page shell ---------- */
      .plan-page {
        position: relative;
        isolation: isolate;
        min-height: 100vh;
        overflow: hidden;
        padding: 40px 0 100px;
        background: linear-gradient(
          180deg,
          #fffdfb 0%,
          #faf5f2 55%,
          #fffdfb 100%
        );
      }

      .plan-glow {
        position: absolute;
        z-index: -1;
        border-radius: 999px;
        filter: blur(100px);
        pointer-events: none;
      }

      .plan-glow-left {
        width: 380px;
        height: 380px;
        top: 160px;
        left: -190px;
        background: rgba(112, 38, 58, 0.08);
      }

      .plan-glow-right {
        width: 330px;
        height: 330px;
        top: 520px;
        right: -180px;
        background: rgba(223, 178, 151, 0.14);
      }

      .oc-container {
        max-width: 1180px;
        margin: 0 auto;
        padding: 0 24px;
      }

      /* ---------- Back link ---------- */
      .plan-back {
        padding: 0;
        border: 0;
        display: inline-flex;
        align-items: center;
        gap: 7px;
        background: transparent;
        color: var(--ink-soft);
        cursor: pointer;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        font-size: 13px;
        font-weight: 600;
        transition: color 180ms var(--ease);
      }

      .plan-back:hover {
        color: var(--brand, #68172f);
      }

      /* ---------- Hero ---------- */
      .plan-hero {
        max-width: 780px;
        margin: 32px 0 40px;
      }

      .plan-hero h1 {
        margin-top: 14px;
        font-size: clamp(38px, 4.4vw, 54px);
        line-height: 1.05;
        letter-spacing: -0.03em;
        font-weight: 700;
        color: #43111f;
      }

      .plan-hero h1 span {
        color: #865260;
      }

      .plan-hero > p {
        max-width: 620px;
        margin-top: 14px;
        font-size: 15px;
        line-height: 1.7;
      }

      .plan-hero-meta {
        display: flex;
        flex-wrap: wrap;
        gap: 16px;
        margin-top: 20px;
      }

      .plan-hero-meta span {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        color: var(--ink-soft);
        font-size: 12px;
        font-weight: 600;
      }

      .plan-hero-meta svg {
        color: var(--brand, #68172f);
      }

      /* ---------- Layout ---------- */
      .plan-layout {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 330px;
        gap: 28px;
        align-items: start;
      }

      .plan-main {
        min-width: 0;
        display: grid;
        gap: 32px;
      }

      /* ---------- Intent card ---------- */
      .plan-intent-card {
        padding: 26px;
        border: 1px solid var(--line);
        border-radius: var(--radius-lg);
        background: rgba(255, 255, 255, 0.9);
        box-shadow: 0 14px 40px rgba(65, 32, 39, 0.045);
      }

      .plan-intent-head {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 20px;
      }

      .plan-intent-head h2 {
        margin-top: 5px;
        font-size: 22px;
        font-weight: 700;
        color: #43111f;
      }

      .plan-intent-icon {
        width: 40px;
        height: 40px;
        flex-shrink: 0;
        display: grid;
        place-items: center;
        border-radius: var(--radius-sm);
        background: var(--brand-soft, #f7e9ec);
        color: var(--brand, #68172f);
      }

      .plan-intent-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
        margin-top: 20px;
      }

      .plan-detail {
        display: flex;
        gap: 12px;
        align-items: center;
        padding: 14px;
        border: 1px solid var(--line-soft);
        border-radius: var(--radius-sm);
        background: var(--surface);
      }

      .plan-detail-icon {
        width: 34px;
        height: 34px;
        flex-shrink: 0;
        display: grid;
        place-items: center;
        border-radius: 9px;
        background: #f8eff0;
        color: var(--brand, #68172f);
      }

      .plan-detail > div:last-child {
        min-width: 0;
        display: grid;
        gap: 3px;
      }

      .plan-detail > div:last-child > span {
        color: var(--ink-soft);
        font-size: 11px;
      }

      .plan-detail strong {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        color: #4f3139;
        font-size: 13px;
        text-transform: capitalize;
      }

      .plan-priority-row {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-top: 18px;
        padding-top: 16px;
        border-top: 1px solid var(--line-soft);
      }

      .plan-priority-row > strong {
        color: var(--ink-soft);
        font-size: 12px;
        font-weight: 600;
      }

      .plan-priority-row > div {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }

      .plan-priority-row span {
        padding: 5px 10px;
        border-radius: 999px;
        background: var(--brand-soft, #f7e9ec);
        color: var(--brand, #68172f);
        font-size: 11px;
        font-weight: 700;
      }

      /* ---------- Section heading ---------- */
      .plan-section-heading {
        display: flex;
        justify-content: space-between;
        align-items: flex-end;
        gap: 20px;
      }

      .plan-section-heading > div:first-child {
        max-width: 610px;
      }

      .plan-section-heading h2 {
        margin-top: 6px;
        font-size: 26px;
        font-weight: 700;
        color: #43111f;
      }

      .plan-section-heading p {
        margin-top: 6px;
        font-size: 13px;
        line-height: 1.65;
      }

      .plan-explanation {
        max-width: 620px;
        display: flex;
        align-items: flex-start;
        gap: 8px;
        margin-top: 14px;
        padding: 12px 14px;
        border-left: 2px solid var(--gold, #b8873f);
        border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
        background: rgba(255, 251, 245, 0.8);
        font-size: 13px;
        line-height: 1.6;
        color: var(--ink);
      }

      .plan-explanation svg {
        flex: 0 0 auto;
        margin-top: 2px;
        color: var(--gold, #b8873f);
      }

      .plan-piece-count {
        min-width: 90px;
        padding: 11px 14px;
        border: 1px solid #e7d5d8;
        border-radius: var(--radius-sm);
        background: var(--surface);
        text-align: center;
      }

      .plan-piece-count strong {
        display: block;
        font-family: Georgia, serif;
        font-size: 24px;
        color: var(--brand, #68172f);
      }

      .plan-piece-count span {
        display: block;
        margin-top: 2px;
        color: var(--ink-soft);
        font-size: 10px;
      }

      /* ---------- Summary sidebar ---------- */
      .plan-summary-wrap {
        position: sticky;
        top: 92px;
      }

      .plan-summary {
        padding: 24px;
        border: 1px solid var(--line);
        border-radius: var(--radius-lg);
        background: rgba(255, 255, 255, 0.95);
        box-shadow: 0 18px 50px rgba(66, 32, 40, 0.07);
      }

      .plan-summary-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 15px;
        color: var(--brand, #68172f);
      }

      .plan-summary-head h2 {
        margin-top: 4px;
        font-size: 19px;
        font-weight: 700;
        color: #43111f;
      }

      .plan-budget-main {
        margin-top: 22px;
      }

      .plan-budget-main > span {
        display: block;
        color: var(--ink-soft);
        font-size: 12px;
      }

      .plan-budget-main strong {
        display: block;
        margin-top: 3px;
        font-family: Georgia, serif;
        font-size: 34px;
        font-weight: 700;
        color: #43111f;
      }

      .plan-budget-main small {
        display: block;
        margin-top: 3px;
        color: var(--ink-soft);
        font-size: 12px;
      }

      .plan-budget-meter {
        width: 100%;
        height: 7px;
        overflow: hidden;
        margin-top: 16px;
        border-radius: 999px;
        background: #efe4e1;
      }

      .plan-budget-meter > div {
        height: 100%;
        border-radius: 999px;
        background: linear-gradient(90deg, #8b304b, #5b1429);
        transition: width 400ms var(--ease);
      }

      .plan-budget-percent {
        display: flex;
        justify-content: space-between;
        gap: 10px;
        margin-top: 8px;
        color: var(--ink-soft);
        font-size: 11px;
      }

      .plan-summary-stats {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
        margin-top: 18px;
      }

      .plan-summary-stats > div {
        padding: 12px;
        border: 1px solid var(--line-soft);
        border-radius: var(--radius-sm);
        background: var(--surface);
      }

      .plan-summary-stats span {
        display: block;
        color: var(--ink-soft);
        font-size: 11px;
      }

      .plan-summary-stats strong {
        display: block;
        margin-top: 4px;
        font-size: 14px;
      }

      .plan-remaining {
        color: var(--success, #4b9a63);
      }

      .plan-budget-status {
        display: flex;
        gap: 10px;
        margin-top: 16px;
        padding: 13px;
        border-radius: var(--radius-sm);
      }

      .plan-budget-safe {
        background: #edf6ef;
        color: #347249;
      }

      .plan-budget-warning {
        background: #fff2ee;
        color: #a24b3f;
      }

      .plan-budget-status > svg {
        flex-shrink: 0;
        margin-top: 1px;
      }

      .plan-budget-status strong {
        display: block;
        font-size: 12px;
      }

      .plan-budget-status p {
        margin-top: 3px;
        color: var(--ink-soft);
        font-size: 11px;
        line-height: 1.55;
      }

      .plan-summary-divider {
        height: 1px;
        margin: 18px 0;
        background: var(--line-soft);
      }

      .plan-categories {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 10px;
      }

      .plan-categories span {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 6px 10px;
        border: 1px solid var(--line);
        border-radius: 999px;
        color: #72555d;
        background: var(--surface);
        font-size: 11px;
      }

      .plan-review {
        width: 100%;
        min-height: 48px;
        margin-top: 20px;
        padding: 0 16px;
        border: 0;
        border-radius: var(--radius-sm);
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        background: linear-gradient(135deg, #701e38, #521326);
        color: #fff;
        cursor: pointer;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        font-size: 13px;
        font-weight: 700;
        box-shadow: 0 10px 24px rgba(91, 20, 42, 0.16);
        transition: transform 200ms var(--ease), box-shadow 200ms var(--ease);
      }

      .plan-review:hover {
        transform: translateY(-2px);
        box-shadow: 0 14px 30px rgba(91, 20, 42, 0.22);
      }

      .plan-review-note {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 7px;
        margin-top: 12px;
        text-align: center;
        color: var(--ink-soft);
        font-size: 11px;
      }

      /* ---------- Empty state ---------- */
      .plan-empty {
        min-height: calc(100vh - 70px);
        padding: 30px;
        display: grid;
        place-items: center;
        background: #fbf6f3;
      }

      .plan-empty-card {
        width: 100%;
        max-width: 520px;
        padding: 46px 36px;
        border: 1px solid var(--line);
        border-radius: var(--radius-lg);
        background: #fff;
        text-align: center;
        box-shadow: 0 20px 60px rgba(70, 34, 43, 0.07);
      }

      .plan-empty-icon {
        width: 50px;
        height: 50px;
        margin: 0 auto 16px;
        display: grid;
        place-items: center;
        border-radius: 999px;
        background: var(--brand-soft, #f7e9ec);
        color: var(--brand, #68172f);
      }

      .plan-empty-card h1 {
        margin-top: 12px;
        font-size: clamp(26px, 3vw, 32px);
        font-weight: 700;
        line-height: 1.2;
        color: #43111f;
      }

      .plan-empty-card p {
        margin: 10px auto 0;
        max-width: 390px;
        font-size: 13px;
        line-height: 1.65;
      }

      .plan-empty-card button {
        min-height: 46px;
        margin-top: 22px;
        padding: 0 20px;
        border: 0;
        border-radius: var(--radius-sm);
        display: inline-flex;
        align-items: center;
        gap: 8px;
        background: var(--brand, #68172f);
        color: #fff;
        cursor: pointer;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        font-size: 13px;
        font-weight: 700;
        transition: transform 200ms var(--ease);
      }

      .plan-empty-card button:hover {
        transform: translateY(-2px);
      }

      /* ---------- Responsive ---------- */
      @media (max-width: 900px) {
        .plan-layout {
          grid-template-columns: 1fr;
        }

        .plan-summary-wrap {
          position: static;
        }
      }

      @media (max-width: 650px) {
        .plan-page {
          padding: 28px 0 72px;
        }

        .plan-hero {
          margin: 24px 0 28px;
        }

        .plan-hero h1 {
          font-size: clamp(32px, 9vw, 40px);
        }

        .plan-intent-grid {
          grid-template-columns: 1fr;
        }

        .plan-section-heading {
          align-items: flex-start;
          flex-direction: column;
        }

        .plan-piece-count {
          min-width: 0;
          display: flex;
          align-items: baseline;
          gap: 8px;
          text-align: left;
        }

        .plan-piece-count strong {
          font-size: 20px;
        }

        .plan-summary-stats {
          grid-template-columns: 1fr;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .plan-page *,
        .plan-empty * {
          transition-duration: 0.001ms !important;
          animation-duration: 0.001ms !important;
        }
      }
    `}</style>
  );
}