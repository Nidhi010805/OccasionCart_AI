"use client";
import Link from "next/link";
import type {
  ReactNode,
} from "react";

import {
  ArrowRight,
  Check,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  WalletCards,
  Search,
  SlidersHorizontal,
  ShoppingBag,
} from "lucide-react";


const OCCASIONS = [
  "Brother's wedding",
  "College farewell",
  "Diwali party",
  "Date night",
];


export default function HomePage() {
  return (
    <main className="home-page">

      {/* =====================================
          HERO
      ====================================== */}

      <section className="home-hero">
        <div className="oc-container">
          <div className="home-hero-grid">
            <div className="home-hero-copy">
              <h1>
                Don&apos;t search for products.
                <span> Tell us where you&apos;re going.</span>
              </h1>

              <p className="home-hero-description">
                Tell us the occasion, what you already have, your budget and the details
                you care about. We coordinate the rest into one complete, shoppable look
                that still feels like your choice.
              </p>

              <div className="home-hero-actions">
                <Link href="/shop" className="oc-button-primary home-primary-cta">
                  Build My Look <Sparkles size={13} />
                </Link>
                <a href="#how-it-works" className="home-reference-secondary">See How It Works</a>
              </div>

              <div className="home-occasion-area">
                <span className="home-small-label">TRY AN OCCASION</span>
                <div className="home-occasion-list">
                  {OCCASIONS.map((occasion) => (
                    <Link key={occasion} href="/shop" className="home-occasion-chip">
                      {occasion}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="home-preview-wrap">
              <HeroCartPreview />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================
          VALUE STRIP
      ====================================== */}

      <section className="home-value-strip">
        <div className="oc-container home-value-grid">
          <Feature
            icon={<Sparkles size={17} />}
            title="Starts with your plan"
            text="Tell us the occasion and what you already have instead of opening endless tabs."
          />

          <Feature
            icon={<WalletCards size={17} />}
            title="Fits your budget"
            text="Choose where you want to spend more and where you would rather save."
          />

          <Feature
            icon={<ShieldCheck size={17} />}
            title="Keeps your taste first"
            text="Every suggestion can be changed, swapped or refined before you decide."
          />

          <Feature
            icon={<CheckCircle2 size={17} />}
            title="Builds a complete look"
            text="Accessories, footwear and finishing pieces are coordinated as one outfit."
          />
        </div>
      </section>


      {/* =====================================
          HOW IT WORKS
      ====================================== */}

      <section
        id="how-it-works"
        className="home-how"
      >
        <div className="oc-container">
          <div className="home-section-heading">
            <span>
              HOW IT WORKS
            </span>

            <h2>
              From one sentence
              <br />
              to a complete look.
            </h2>

            <p>
              You bring the occasion and your preferences. We turn them into a coordinated
              shopping direction, then let you shape every detail until it feels right.
            </p>
          </div>

          <div className="home-how-layout">
            <div className="home-ai-flow" aria-label="OccasionCart shopping flow">
              <div className="home-flow-rail" aria-hidden="true"><span /></div>
              <FlowStep icon={<Sparkles size={18} />} number="01" title="Tell us your plan" text="Share the occasion, what you already own, your total budget and the details you care about." example="Bhai ki shaadi · lavender lehenga · ₹10k" />
              <FlowStep icon={<Search size={18} />} number="02" title="We find the right direction" text="Your preferences become a clear style and spending plan, so every recommendation has a reason." example="Royal evening · jewellery priority · silver accents" />
              <FlowStep icon={<ShoppingBag size={18} />} number="03" title="See the whole look together" text="Jewellery, footwear, bag and finishing pieces are coordinated as one look instead of separate searches." example="3 coordinated picks · ₹7,898 planned" />
              <FlowStep icon={<SlidersHorizontal size={18} />} number="04" title="Refine it your way" text="Want a bolder necklace or cheaper heels? Change one preference and the look updates around it." example="Premium jewellery · economical footwear" />
              <FlowStep icon={<CheckCircle2 size={18} />} number="05" title="Approve when it feels right" text="Nothing is final until you like the combination. Review the complete cart, then continue to checkout." example="₹9,196 / ₹10,000 · ready when you are" />
            </div>

            <div className="home-flow-visual" aria-label="Example coordinated wedding look">
              <div className="home-flow-visual-head">
                <span>YOUR LOOK, COMING TOGETHER</span>
                <strong>Wedding night · Lavender</strong>
              </div>
              <div className="home-flow-image-grid">
                <figure className="home-flow-image-main">
                  <img src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=700&q=85" alt="Lavender Indian occasion outfit" loading="lazy" />
                  <figcaption>Your outfit</figcaption>
                </figure>
                <figure>
                  <img src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=360&q=85" alt="Kundan jewellery" loading="lazy" />
                  <figcaption>Jewellery</figcaption>
                </figure>
                <figure>
                  <img src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=360&q=85" alt="Embellished heels" loading="lazy" />
                  <figcaption>Footwear</figcaption>
                </figure>
                <figure>
                  <img src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=360&q=85" alt="Silver occasion bag" loading="lazy" />
                  <figcaption>Bag</figcaption>
                </figure>
              </div>
              <div className="home-flow-result">
                <span className="home-flow-result-dot" />
                <div><small>COORDINATED TOTAL</small><strong>₹9,196 / ₹10,000</strong></div>
                <span>4-piece plan</span>
              </div>
            </div>
          </div>
        </div>
      </section>


      <section className="home-inspiration">
        <div className="oc-container home-inspiration-grid">
          <div className="home-inspiration-copy">
            <span className="home-section-label">MADE AROUND YOUR CHOICE</span>
            <h2>Your outfit sets the direction. Everything else follows.</h2>
            <p>Already have the dress, lehenga or shirt? Start there. OccasionCart helps complete the look around your colours, occasion, comfort and budget.</p>
            <Link href="/shop" className="home-inline-link">Explore a look <ArrowRight size={15} /></Link>
          </div>
          <div className="home-look-grid">
            <figure className="home-look-card home-look-large">
              <img src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85" alt="Elegant Indian occasion outfit" loading="lazy" />
              <figcaption><span>WEDDING NIGHT</span><strong>Royal & refined</strong></figcaption>
            </figure>
            <figure className="home-look-card">
              <img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=700&q=85" alt="Modern fashion look" loading="lazy" />
              <figcaption><span>DATE NIGHT</span><strong>Modern minimal</strong></figcaption>
            </figure>
            <figure className="home-look-card">
              <img src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=85" alt="Festive evening outfit" loading="lazy" />
              <figcaption><span>FESTIVE</span><strong>Statement details</strong></figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* =====================================
          EXPERIENCE
      ====================================== */}

      <section className="home-experience">
        <div className="oc-container home-experience-grid">

          <div className="home-experience-copy">
            <span className="home-section-label">
              SHOP DIFFERENTLY
            </span>

            <h2>
              Stop searching.
              <br />
              Start describing.
            </h2>

            <p>
              Instead of deciding every category from scratch, start with what you want to wear
              and the kind of look you have in mind. OccasionCart brings the supporting pieces
              together so the final combination feels intentional.
            </p>

            <div className="home-check-list">
              <CheckRow>
                Start with what you already own
              </CheckRow>

              <CheckRow>
                Set one total look budget
              </CheckRow>

              <CheckRow>
                Choose where to spend more or less
              </CheckRow>

              <CheckRow>
                Swap or refine any recommendation
              </CheckRow>
            </div>

            <Link
              href="/shop"
              className="home-inline-link"
            >
              Try OccasionCart

              <ArrowRight size={14} />
            </Link>
          </div>


          <div className="home-conversation-card">
            <div className="home-conversation-top">
              <div>
                <span className="home-ai-dot" />

                OCCASIONCART STYLIST
              </div>

              <span>
                READY
              </span>
            </div>

            <div className="home-user-message">
              Bhai ki shaadi hai, night
              function. Lavender lehenga
              already hai. Budget ₹10k.
              Jewellery premium chahiye but
              footwear aur clutch economical.
            </div>

            <div className="home-ai-message">
              <div className="home-ai-avatar">
                <Sparkles size={13} />
              </div>

              <div>
                <strong>
                  Got it.
                </strong>

                <p>
                  I&apos;ll build the look around
                  your lavender lehenga, keep
                  the evening styling refined,
                  and spend more on jewellery
                  while saving on the supporting
                  pieces.
                </p>
              </div>
            </div>

            <div className="home-plan-mini">
              <MiniPlan
                label="Jewellery"
                value="Premium"
              />

              <MiniPlan
                label="Footwear"
                value="Economical"
              />

              <MiniPlan
                label="Clutch"
                value="Economical"
              />
            </div>
          </div>
        </div>
      </section>


      {/* =====================================
          CTA
      ====================================== */}

      <section className="home-final-section">
        <div className="oc-container">
          <div className="home-final-cta">
            <div className="home-final-glow" />

            <div>
              <span>
                YOUR NEXT LOOK STARTS HERE
              </span>

              <h2>
                Ready for your
                perfect look?
              </h2>

              <p>
                Start with your occasion, outfit and budget.
                We&apos;ll bring the complete look together,
                then you can shape it until it feels like you.
              </p>
            </div>

            <Link
              href="/shop"
              className="home-final-button"
            >
              <Sparkles size={14} />

              Start Shopping

              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>


      <HomeStyles />
    </main>
  );
}


/* =========================================
   HERO CART PREVIEW
========================================= */

function HeroCartPreview() {
  return (
    <div className="home-cart-card">
      <div className="home-cart-prompt">
        <div className="home-cart-prompt-icon"><Sparkles size={12} /></div>
        <p>“Bhai ki shaadi hai. I already have a lavender lehenga. ₹10k budget.”</p>
      </div>

      <div className="home-cart-heading">
        <div><h3>Curated Cart</h3></div>
        <div className="home-cart-budget">
          <span>TOTAL BUDGET</span>
          <strong>₹9,196 / ₹10,000</strong>
        </div>
      </div>

      <div className="home-cart-products">
        <PreviewItem image="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=180&q=85" category="JEWELLERY" name="Kundan Choker Set" meta="Silver / Lavender accents" price="₹3,450" />
        <PreviewItem image="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=180&q=85" category="FOOTWEAR" name="Embellished Block Heels" meta="Silver / 3 inch" price="₹2,899" />
        <PreviewItem image="https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=180&q=85" category="CLUTCH" name="Pearl Trim Potli" meta="Metallic Silver" price="₹1,549" />
      </div>

      <div className="home-add-makeup">
        <span>+</span>
        <div><strong>Add Makeup</strong><small>₹804 remaining</small></div>
      </div>
    </div>
  );
}


function PreviewItem({
  image,
  category,
  name,
  meta,
  price,
}: {
  image: string;
  category: string;
  name: string;
  meta: string;
  price: string;
}) {
  return (
    <div className="home-preview-item">
      <div className="home-preview-image">
        <img src={image} alt={name} loading="lazy" />
      </div>

      <div className="home-preview-info">
        <span>
          {category}
        </span>

        <strong>
          {name}
        </strong>

        <small>
          {meta}
        </small>
      </div>

      <strong className="home-preview-price">
        {price}
      </strong>
    </div>
  );
}



function FlowStep({ icon, number, title, text, example }: { icon: ReactNode; number: string; title: string; text: string; example: string; }) {
  return (
    <article className="home-flow-step">
      <div className="home-flow-node"><span>{icon}</span></div>
      <div className="home-flow-copy">
        <small>STEP {number}</small>
        <h3>{title}</h3>
        <p>{text}</p>
        <div className="home-flow-example"><span className="home-flow-pulse" />{example}</div>
      </div>
    </article>
  );
}

/* =========================================
   HOW IT WORKS CARD
========================================= */

function JourneyCard({
  number,
  title,
  text,
}: {
  number: string;
  title: string;
  text: string;
}) {
  return (
    <article className="home-journey-card">
      <div className="home-journey-number">
        {number}
      </div>

      <h3>
        {title}
      </h3>

      <p>
        {text}
      </p>

      <div className="home-journey-line" />
    </article>
  );
}


/* =========================================
   FEATURE
========================================= */

function Feature({
  icon,
  title,
  text,
}: {
  icon: ReactNode;
  title: string;
  text: string;
}) {
  return (
    <article className="home-feature">
      <div className="home-feature-icon">
        {icon}
      </div>

      <div>
        <strong>
          {title}
        </strong>

        <p>
          {text}
        </p>
      </div>
    </article>
  );
}


function CheckRow({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="home-check-row">
      <span>
        <Check size={11} />
      </span>

      {children}
    </div>
  );
}


function MiniPlan({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <span>
        {label}
      </span>

      <strong>
        {value}
      </strong>
    </div>
  );
}


/* =========================================
   STYLES
========================================= */

function HomeStyles() {
  return (
    <style jsx global>{`

      .home-page {
        overflow: hidden;
      }


      /* ==================================
         HERO
      ================================== */

      .home-hero {
        position: relative;

        min-height: 680px;

        display: flex;
        align-items: center;

        padding: 72px 0 82px;
      }


      .home-hero-glow {
        position: absolute;

        pointer-events: none;

        border-radius: 999px;

        filter: blur(2px);
      }


      .home-glow-one {
        width: 430px;
        height: 430px;

        top: -210px;
        right: -100px;

        background:
          radial-gradient(
            circle,
            rgba(
              184,
              135,
              70,
              0.1
            ),
            transparent 70%
          );
      }


      .home-glow-two {
        width: 420px;
        height: 420px;

        left: -230px;
        bottom: -220px;

        background:
          radial-gradient(
            circle,
            rgba(
              91,
              15,
              34,
              0.055
            ),
            transparent 70%
          );
      }


      .home-hero-grid {
        position: relative;

        z-index: 2;

        display: grid;

        grid-template-columns:
          minmax(0, 1.08fr)
          minmax(360px, 0.92fr);

        gap: 72px;

        align-items: center;
      }


      .home-hero-copy {
        max-width: 690px;
      }


      .home-eyebrow {
        width: fit-content;

        display: inline-flex;
        align-items: center;

        gap: 8px;

        margin-bottom: 22px;

        color: #7a5360;

        font-size: 9px;

        font-weight: 800;

        letter-spacing: 0.13em;
      }


      .home-eyebrow-icon {
        width: 26px;
        height: 26px;

        display: grid;
        place-items: center;

        border: 1px solid #e3ced3;

        border-radius: 999px;

        background: #fff9f7;

        color: var(--brand);
      }


      .home-hero h1 {
        max-width: 680px;

        margin: 0;

        font-size:
          clamp(
            50px,
            5.7vw,
            76px
          );

        line-height: 0.98;

        letter-spacing:
          -0.052em;

        font-weight: 500;
      }


      .home-hero h1 span {
        color: var(--brand);
      }


      .home-hero-description {
        max-width: 580px;

        margin:
          25px 0 0;

        color: var(--muted);

        font-size: 14px;

        line-height: 1.75;
      }


      .home-hero-actions {
        display: flex;

        align-items: center;

        gap: 18px;

        margin-top: 27px;
      }


      .home-primary-cta {
        min-height: 45px;

        padding:
          0 18px !important;
      }


      .home-text-link {
        display: inline-flex;

        align-items: center;

        gap: 4px;

        color: #654d54;

        text-decoration: none;

        font-size: 11px;

        font-weight: 700;
      }


      .home-text-link:hover {
        color: var(--brand);
      }


      .home-trust-row {
        display: flex;

        flex-wrap: wrap;

        gap: 16px;

        margin-top: 25px;

        color: #756369;

        font-size: 9px;

        font-weight: 600;
      }


      .home-trust-row > div {
        display: flex;

        align-items: center;

        gap: 5px;
      }


      .home-trust-row svg {
        color: var(--success);
      }


      .home-occasion-area {
        margin-top: 31px;

        padding-top: 21px;

        border-top:
          1px solid
          rgba(
            92,
            53,
            62,
            0.1
          );
      }


      .home-small-label {
        display: block;

        margin-bottom: 9px;

        color: #9a858a;

        font-size: 8px;

        font-weight: 800;

        letter-spacing: 0.13em;
      }


      .home-occasion-list {
        display: flex;

        flex-wrap: wrap;

        gap: 7px;
      }


      .home-occasion-chip {
        padding: 6px 10px;

        border:
          1px solid
          #e5d7d4;

        border-radius: 999px;

        background:
          rgba(
            255,
            255,
            255,
            0.6
          );

        color: #77636a;

        text-decoration: none;

        font-size: 9px;

        transition:
          border-color 150ms ease,
          background 150ms ease,
          color 150ms ease;
      }


      .home-occasion-chip:hover {
        border-color: #d6b9c0;

        background:
          var(--brand-soft);

        color: var(--brand);
      }


      /* ==================================
         PREVIEW
      ================================== */

      .home-preview-wrap {
        position: relative;

        width: 100%;

        max-width: 425px;

        justify-self: end;
      }


      .home-preview-decoration {
        position: absolute;

        inset:
          26px -18px -20px 25px;

        border:
          1px solid
          rgba(
            184,
            135,
            70,
            0.19
          );

        border-radius: 22px;

        transform:
          rotate(2.2deg);
      }


      .home-preview-badge {
        position: absolute;

        z-index: 3;

        top: -14px;
        right: 20px;

        display: flex;

        align-items: center;

        gap: 6px;

        padding:
          7px 10px;

        border:
          1px solid
          #dce9df;

        border-radius: 999px;

        background: #fbfffc;

        color: #54715d;

        font-size: 7px;

        font-weight: 800;

        letter-spacing: 0.08em;

        box-shadow:
          0 7px 20px
          rgba(
            44,
            70,
            51,
            0.08
          );
      }


      .home-preview-badge
        > span {
        width: 5px;
        height: 5px;

        border-radius: 999px;

        background: #4b9a63;
      }


      .home-cart-card {
        position: relative;

        z-index: 2;

        padding: 20px;

        border:
          1px solid
          #e3d5d2;

        border-radius: 19px;

        background:
          rgba(
            255,
            252,
            249,
            0.96
          );

        box-shadow:
          0 24px 65px
          rgba(
            71,
            32,
            42,
            0.1
          );
      }


      .home-cart-prompt {
        display: flex;

        gap: 9px;

        align-items: flex-start;

        padding: 12px;

        border-radius: 11px;

        background: #f7efec;
      }


      .home-cart-prompt-icon {
        width: 25px;
        height: 25px;

        flex-shrink: 0;

        display: grid;

        place-items: center;

        border-radius: 8px;

        background: #fffaf8;

        color: var(--brand);
      }


      .home-cart-prompt p {
        margin: 2px 0 0;

        color: #654f55;

        font-family:
          Georgia,
          "Times New Roman",
          serif;

        font-size: 11px;

        line-height: 1.55;
      }


      .home-cart-heading {
        display: flex;

        justify-content:
          space-between;

        gap: 16px;

        align-items: flex-end;

        padding: 20px 2px 13px;

        border-bottom:
          2px solid
          var(--brand);
      }


      .home-cart-heading
        span,
      .home-cart-budget span {
        display: block;

        color: #9b8188;

        font-size: 7px;

        font-weight: 800;

        letter-spacing: 0.11em;
      }


      .home-cart-heading h3 {
        margin: 3px 0 1px;

        font-size: 23px;

        font-weight: 500;
      }


      .home-cart-heading p {
        margin: 0;

        color: var(--muted);

        font-size: 8px;
      }


      .home-cart-budget {
        text-align: right;
      }


      .home-cart-budget strong {
        display: block;

        margin-top: 4px;

        color: #4e1b29;

        font-size: 12px;
      }


      .home-cart-products {
        display: grid;
      }


      .home-preview-item {
        display: grid;

        grid-template-columns:
          43px
          minmax(0, 1fr)
          auto;

        gap: 10px;

        align-items: center;

        padding: 13px 1px;

        border-bottom:
          1px solid
          #eee3e0;
      }


      .home-preview-image {
        width: 43px;
        height: 43px;

        display: grid;

        place-items: center;

        border:
          1px solid
          #eadbd8;

        border-radius: 10px;

        background:
          linear-gradient(
            145deg,
            #f5e9e7,
            #fffaf8
          );

        color: var(--gold);

        font-size: 18px;
      }


      .home-preview-info {
        min-width: 0;

        display: grid;

        gap: 2px;
      }


      .home-preview-info span {
        color: var(--brand);

        font-size: 6px;

        font-weight: 800;

        letter-spacing: 0.09em;
      }


      .home-preview-info
        > strong {
        overflow: hidden;

        color: #3e262c;

        font-size: 10px;

        text-overflow:
          ellipsis;

        white-space: nowrap;
      }


      .home-preview-info small {
        color: #9a858a;

        font-size: 7px;
      }


      .home-preview-price {
        color: #4b3339;

        font-size: 9px;
      }


      .home-budget-meter {
        padding-top: 15px;
      }


      .home-budget-meter
        > div:first-child {
        display: flex;

        justify-content:
          space-between;

        align-items: center;
      }


      .home-budget-meter
        > div:first-child
        span {
        color: #9c898d;

        font-size: 7px;

        font-weight: 800;

        letter-spacing: 0.1em;
      }


      .home-budget-meter
        > div:first-child
        strong {
        color: #4b1726;

        font-size: 11px;
      }


      .home-budget-line {
        height: 5px;

        margin-top: 7px;

        overflow: hidden;

        border-radius: 999px;

        background: #eadfda;
      }


      .home-budget-line div {
        width: 74%;
        height: 100%;

        border-radius: inherit;

        background:
          linear-gradient(
            90deg,
            #7b2941,
            #a46a78
          );
      }


      .home-budget-bottom {
        display: flex;

        justify-content:
          space-between;

        margin-top: 7px;

        font-size: 7px;
      }


      .home-budget-bottom span {
        display: flex;

        align-items: center;

        gap: 3px;

        color: var(--success);
      }


      .home-budget-bottom strong {
        color: #756267;
      }


      .home-cart-approval {
        display: flex;

        align-items: center;

        justify-content: center;

        gap: 5px;

        margin-top: 15px;

        padding-top: 11px;

        border-top:
          1px solid
          #eee2df;

        color: #826c72;

        font-size: 7px;

        font-weight: 700;
      }


      .home-cart-approval svg {
        color: var(--brand);
      }


      /* ==================================
         FEATURE STRIP
      ================================== */

      .home-value-strip {
        border-top:
          1px solid
          #eadeda;

        border-bottom:
          1px solid
          #eadeda;

        background:
          rgba(
            255,
            250,
            247,
            0.7
          );
      }


      .home-value-grid {
        display: grid;

        grid-template-columns:
          repeat(
            4,
            minmax(0, 1fr)
          );
      }


      .home-feature {
        min-height: 125px;

        display: flex;

        align-items: center;

        gap: 11px;

        padding:
          24px 20px;

        border-right:
          1px solid
          #eadeda;
      }


      .home-feature:first-child {
        border-left:
          1px solid
          #eadeda;
      }


      .home-feature-icon {
        width: 35px;
        height: 35px;

        flex-shrink: 0;

        display: grid;

        place-items: center;

        border-radius: 10px;

        background:
          var(--brand-soft);

        color: var(--brand);
      }


      .home-feature strong {
        display: block;

        color: #4d2833;

        font-size: 10px;
      }


      .home-feature p {
        margin:
          4px 0 0;

        color: var(--muted);

        font-size: 8px;

        line-height: 1.55;
      }


      /* ==================================
         HOW IT WORKS
      ================================== */

      .home-how {
        padding: 95px 0;

        background:
          #fffaf7;
      }


      .home-section-heading {
        max-width: 640px;

        margin:
          0 auto 48px;

        text-align: center;
      }


      .home-section-heading
        > span,
      .home-section-label {
        color: var(--brand);

        font-size: 8px;

        font-weight: 800;

        letter-spacing: 0.14em;
      }


      .home-section-heading h2 {
        margin: 10px 0 12px;

        font-size:
          clamp(
            36px,
            4vw,
            49px
          );

        line-height: 1.03;

        letter-spacing:
          -0.035em;

        font-weight: 500;
      }


      .home-section-heading p {
        max-width: 520px;

        margin: 0 auto;

        color: var(--muted);

        font-size: 11px;

        line-height: 1.7;
      }


      .home-journey-grid {
        display: grid;

        grid-template-columns:
          repeat(
            4,
            minmax(0, 1fr)
          );

        gap: 13px;
      }


      .home-journey-card {
        position: relative;

        min-height: 205px;

        padding: 22px;

        overflow: hidden;

        border:
          1px solid
          #e7dad7;

        border-radius: 15px;

        background: #fffdfb;

        transition:
          transform 170ms ease,
          box-shadow 170ms ease,
          border-color 170ms ease;
      }


      .home-journey-card:hover {
        transform:
          translateY(-3px);

        border-color:
          #dbc3c9;

        box-shadow:
          0 15px 35px
          rgba(
            68,
            31,
            41,
            0.06
          );
      }


      .home-journey-number {
        width: 34px;
        height: 34px;

        display: grid;

        place-items: center;

        border:
          1px solid
          #e3d1d5;

        border-radius: 9px;

        color: var(--brand);

        font-size: 8px;

        font-weight: 800;
      }


      .home-journey-card h3 {
        margin:
          21px 0 8px;

        font-size: 19px;

        font-weight: 500;
      }


      .home-journey-card p {
        margin: 0;

        color: var(--muted);

        font-size: 9px;

        line-height: 1.65;
      }


      .home-journey-line {
        position: absolute;

        left: 0;
        bottom: 0;

        width: 0;
        height: 2px;

        background:
          var(--brand);

        transition:
          width 180ms ease;
      }


      .home-journey-card:hover
        .home-journey-line {
        width: 100%;
      }


      /* ==================================
         EXPERIENCE
      ================================== */

      .home-experience {
        padding: 95px 0;

        border-top:
          1px solid
          #eee2df;
      }


      .home-experience-grid {
        display: grid;

        grid-template-columns:
          minmax(0, 0.9fr)
          minmax(380px, 1.1fr);

        gap: 90px;

        align-items: center;
      }


      .home-experience-copy {
        max-width: 500px;
      }


      .home-experience-copy h2 {
        margin:
          11px 0 17px;

        font-size:
          clamp(
            38px,
            4vw,
            52px
          );

        line-height: 1;

        letter-spacing:
          -0.04em;

        font-weight: 500;
      }


      .home-experience-copy
        > p {
        margin: 0;

        color: var(--muted);

        font-size: 11px;

        line-height: 1.75;
      }


      .home-check-list {
        display: grid;

        gap: 10px;

        margin-top: 24px;
      }


      .home-check-row {
        display: flex;

        align-items: center;

        gap: 8px;

        color: #654f55;

        font-size: 10px;

        font-weight: 600;
      }


      .home-check-row span {
        width: 20px;
        height: 20px;

        display: grid;

        place-items: center;

        border-radius: 999px;

        background:
          #edf5ef;

        color: var(--success);
      }


      .home-inline-link {
        display: inline-flex;

        align-items: center;

        gap: 6px;

        margin-top: 27px;

        color: var(--brand);

        text-decoration: none;

        font-size: 10px;

        font-weight: 800;
      }


      .home-conversation-card {
        padding: 20px;

        border:
          1px solid
          #e1d3d0;

        border-radius: 18px;

        background:
          rgba(
            255,
            252,
            249,
            0.92
          );

        box-shadow:
          0 20px 55px
          rgba(
            68,
            30,
            40,
            0.07
          );
      }


      .home-conversation-top {
        display: flex;

        justify-content:
          space-between;

        align-items: center;

        padding-bottom: 14px;

        border-bottom:
          1px solid
          #eee3e0;

        color: #917c82;

        font-size: 7px;

        font-weight: 800;

        letter-spacing: 0.1em;
      }


      .home-conversation-top
        > div {
        display: flex;

        align-items: center;

        gap: 6px;
      }


      .home-ai-dot {
        width: 6px;
        height: 6px;

        border-radius: 999px;

        background: #4d9b66;
      }


      .home-user-message {
        width: 78%;

        margin:
          20px 0 18px auto;

        padding: 13px 15px;

        border-radius:
          13px 13px 3px 13px;

        background:
          var(--brand);

        color: white;

        font-size: 10px;

        line-height: 1.65;
      }


      .home-ai-message {
        width: 84%;

        display: flex;

        gap: 10px;

        padding: 14px;

        border:
          1px solid
          #e8dcd9;

        border-radius:
          13px 13px 13px 3px;

        background: #faf4f1;
      }


      .home-ai-avatar {
        width: 28px;
        height: 28px;

        flex-shrink: 0;

        display: grid;

        place-items: center;

        border-radius: 8px;

        background:
          var(--brand-soft);

        color: var(--brand);
      }


      .home-ai-message strong {
        color: #4e2833;

        font-family:
          Georgia,
          "Times New Roman",
          serif;

        font-size: 12px;
      }


      .home-ai-message p {
        margin:
          4px 0 0;

        color: var(--muted);

        font-size: 9px;

        line-height: 1.65;
      }


      .home-plan-mini {
        display: grid;

        grid-template-columns:
          repeat(
            3,
            minmax(0, 1fr)
          );

        gap: 7px;

        margin-top: 16px;
      }


      .home-plan-mini > div {
        padding: 10px;

        border:
          1px solid
          #eadeda;

        border-radius: 9px;

        background: #fffdfb;
      }


      .home-plan-mini span {
        display: block;

        color: #99858a;

        font-size: 7px;
      }


      .home-plan-mini strong {
        display: block;

        margin-top: 3px;

        color: #582334;

        font-size: 9px;
      }


      /* ==================================
         FINAL CTA
      ================================== */

      .home-final-section {
        padding:
          25px 0 30px;
      }


      .home-final-cta {
        position: relative;

        min-height: 235px;

        overflow: hidden;

        display: flex;

        justify-content:
          space-between;

        align-items: center;

        gap: 35px;

        padding:
          42px 48px;

        border-radius: 21px;

        background:
          linear-gradient(
            120deg,
            #481020,
            #711d37
          );

        color: white;

        box-shadow:
          0 22px 55px
          rgba(
            72,
            16,
            32,
            0.15
          );
      }


      .home-final-glow {
        position: absolute;

        width: 300px;
        height: 300px;

        top: -170px;
        right: 130px;

        border-radius: 999px;

        background:
          radial-gradient(
            circle,
            rgba(
              224,
              184,
              128,
              0.18
            ),
            transparent 68%
          );
      }


      .home-final-cta
        > div:not(
          .home-final-glow
        ) {
        position: relative;

        z-index: 2;
      }


      .home-final-cta span {
        color: #d8b9c2;

        font-size: 7px;

        font-weight: 800;

        letter-spacing: 0.13em;
      }


      .home-final-cta h2 {
        margin:
          8px 0 10px;

        color: white;

        font-size:
          clamp(
            32px,
            4vw,
            45px
          );

        line-height: 1;

        font-weight: 500;
      }


      .home-final-cta p {
        max-width: 510px;

        margin: 0;

        color:
          rgba(
            255,
            255,
            255,
            0.67
          );

        font-size: 10px;

        line-height: 1.65;
      }


      .home-final-button {
        position: relative;

        z-index: 2;

        min-height: 44px;

        flex-shrink: 0;

        display: inline-flex;

        align-items: center;

        justify-content: center;

        gap: 7px;

        padding:
          0 17px;

        border:
          1px solid
          rgba(
            255,
            255,
            255,
            0.45
          );

        border-radius: 10px;

        background: white;

        color: #58142a;

        text-decoration: none;

        font-size: 10px;

        font-weight: 800;

        box-shadow:
          0 10px 25px
          rgba(
            31,
            4,
            12,
            0.15
          );

        transition:
          transform 150ms ease;
      }


      .home-final-button:hover {
        transform:
          translateY(-2px);
      }


      /* ==================================
         RESPONSIVE
      ================================== */

      @media (
        max-width: 980px
      ) {
        .home-hero-grid {
          gap: 38px;

          grid-template-columns:
            minmax(0, 1fr)
            minmax(330px, 0.8fr);
        }

        .home-value-grid {
          grid-template-columns:
            repeat(
              2,
              minmax(0, 1fr)
            );
        }

        .home-feature:nth-child(2) {
          border-right: 0;
        }

        .home-feature:nth-child(3) {
          border-left:
            1px solid
            #eadeda;
        }

        .home-feature:nth-child(-n+2) {
          border-bottom:
            1px solid
            #eadeda;
        }

        .home-journey-grid {
          grid-template-columns:
            repeat(
              2,
              minmax(0, 1fr)
            );
        }

        .home-experience-grid {
          gap: 45px;
        }
      }


      @media (
        max-width: 780px
      ) {
        .home-hero {
          padding:
            55px 0 70px;
        }

        .home-hero-grid {
          grid-template-columns:
            1fr;

          gap: 60px;
        }

        .home-hero-copy {
          max-width: 650px;
        }

        .home-preview-wrap {
          max-width: 480px;

          justify-self: center;
        }

        .home-experience-grid {
          grid-template-columns:
            1fr;

          gap: 45px;
        }

        .home-experience-copy {
          max-width: 600px;
        }

        .home-final-cta {
          align-items:
            flex-start;

          flex-direction:
            column;

          padding: 38px;
        }
      }


      @media (
        max-width: 560px
      ) {
        .home-hero {
          min-height: 0;

          padding:
            42px 0 60px;
        }

        .home-hero h1 {
          font-size: 44px;
        }

        .home-hero-description {
          font-size: 12px;
        }

        .home-hero-actions {
          align-items:
            flex-start;

          flex-direction:
            column;

          gap: 13px;
        }

        .home-primary-cta {
          width: 100%;
        }

        .home-trust-row {
          display: grid;

          grid-template-columns:
            1fr;
        }

        .home-preview-decoration {
          display: none;
        }

        .home-preview-badge {
          right: 10px;
        }

        .home-cart-card {
          padding: 15px;
        }

        .home-value-grid {
          grid-template-columns:
            1fr;
        }

        .home-feature,
        .home-feature:first-child,
        .home-feature:nth-child(3) {
          border-left: 0;
          border-right: 0;
          border-bottom:
            1px solid
            #eadeda;
        }

        .home-feature:last-child {
          border-bottom: 0;
        }

        .home-how,
        .home-experience {
          padding:
            70px 0;
        }

        .home-journey-grid {
          grid-template-columns:
            1fr;
        }

        .home-journey-card {
          min-height: 175px;
        }

        .home-user-message,
        .home-ai-message {
          width: 92%;
        }

        .home-plan-mini {
          grid-template-columns:
            1fr;
        }

        .home-final-cta {
          min-height: 0;

          padding:
            30px 23px;
        }

        .home-final-button {
          width: 100%;
        }
      }


      /* SAMPLE-REFERENCE UI OVERRIDES */
      .home-page { background:#fbf8f6; color:#241416; }
      .home-hero { min-height:720px; display:block; padding:0; background:#fbf8f6; }
      .home-hero-grid { min-height:595px; grid-template-columns:minmax(0,1.15fr) minmax(340px,.85fr); gap:92px; align-items:center; padding:58px 0 48px; }
      .home-hero-copy { max-width:640px; }
      .home-hero h1 { max-width:640px; margin:0; color:#171111; font-family:Georgia,"Times New Roman",serif; font-size:clamp(46px,4.25vw,64px); font-weight:700; line-height:.98; letter-spacing:-.045em; }
      .home-hero-description { max-width:570px; margin:24px 0 0; color:#776b6d; font-size:13px; line-height:1.65; }
      .home-hero-actions { gap:13px; margin-top:25px; }
      .home-primary-cta { min-height:40px; display:inline-flex; align-items:center; justify-content:center; gap:7px; padding:0 18px!important; border-radius:8px; background:#68172f; color:white; font-size:10px; font-weight:800; text-decoration:none; box-shadow:none; }
      .home-reference-secondary { min-height:40px; display:inline-flex; align-items:center; justify-content:center; padding:0 18px; border:1px solid #bdb4b1; border-radius:8px; background:rgba(255,255,255,.45); color:#4f4446; font-size:var(--small-size); font-weight:700; text-decoration:none; }
      .home-occasion-area { margin-top:42px; padding-top:0; border-top:0; }
      .home-small-label { margin-bottom:10px; color:#9e8d90; font-size:8px; }
      .home-occasion-list { gap:8px; }
      .home-occasion-chip { padding:6px 11px; border-color:#e2d8d5; background:#fffdfc; color:#705f63; font-size:8px; }
      .home-preview-wrap { max-width:405px; justify-self:end; }
      .home-preview-decoration,.home-preview-badge { display:none; }
      .home-cart-card { padding:20px 22px 21px; border:1px solid #ece4e1; border-radius:14px; background:#fffefd; box-shadow:0 11px 28px rgba(69,40,48,.07); }
      .home-cart-prompt { gap:8px; padding:11px 12px; border-radius:9px; background:#faf5f3; }
      .home-cart-prompt-icon { width:24px; height:24px; border-radius:999px; background:#6b1730; color:#fff; }
      .home-cart-prompt p { margin:1px 0 0; color:#5e4c50; font-family:Georgia,"Times New Roman",serif; font-size:10px; font-style:italic; line-height:1.5; }
      .home-cart-heading { padding:18px 0 10px; align-items:end; border-bottom:2px solid #6a1730; }
      .home-cart-heading h3 { margin:0; color:#5c1a2c; font-family:Georgia,"Times New Roman",serif; font-size:18px; font-weight:700; }
      .home-cart-budget span { color:#8e7b80; font-size:6px; }
      .home-cart-budget strong { margin-top:2px; color:#27181c; font-size:9px; }
      .home-preview-item { grid-template-columns:45px minmax(0,1fr) auto; gap:11px; padding:14px 0; border-bottom:0; }
      .home-preview-image { width:45px; height:45px; border:0; border-radius:7px; background:linear-gradient(145deg,#f0eeee,#fbf8f5); color:#766a6d; font-size:17px; }
      .home-preview-info { gap:1px; }
      .home-preview-info span:empty { display:none; }
      .home-preview-info>strong { color:#2f2326; font-size:9px; }
      .home-preview-info small { color:#8b7e81; font-size:7px; }
      .home-preview-price { color:#2d2225; font-size:9px; }
      .home-add-makeup { display:flex; align-items:center; gap:10px; margin-top:3px; padding-top:5px; }
      .home-add-makeup>span { width:40px; height:40px; display:grid; place-items:center; border-radius:6px; background:#f8f2f0; color:#7a2940; font-size:20px; font-weight:300; }
      .home-add-makeup div { display:grid; gap:1px; }
      .home-add-makeup strong { color:#6d2539; font-size:9px; }
      .home-add-makeup small { color:#9a8b8f; font-size:7px; }
      @media (max-width:980px) { .home-hero-grid{grid-template-columns:minmax(0,1fr) minmax(315px,.85fr);gap:44px}.home-hero h1{font-size:clamp(42px,5.5vw,57px)} }
      @media (max-width:780px) { .home-hero-grid{min-height:0;grid-template-columns:1fr;gap:42px;padding:52px 0 66px}.home-hero-copy{max-width:620px}.home-preview-wrap{width:100%;max-width:480px;justify-self:center} }
      @media (max-width:560px) { .home-hero{padding:0}.home-hero-grid{padding:38px 0 54px}.home-hero h1{font-size:clamp(38px,11vw,48px);line-height:1.02}.home-hero h1 br{display:none}.home-hero-description{font-size:12px}.home-hero-actions{align-items:stretch;flex-direction:column}.home-primary-cta,.home-reference-secondary{width:100%}.home-occasion-area{margin-top:32px}.home-cart-card{padding:15px}.home-preview-item{grid-template-columns:42px minmax(0,1fr) auto;gap:9px}.home-preview-image{width:42px;height:42px} }


      /* POLISHED RESPONSIVE + VISUAL UPGRADE */
      .home-page { background:#fbf8f6; }
      .home-hero { min-height:auto; }
      .home-hero-grid { min-height:600px; gap:64px; padding:72px 0 62px; }
      .home-hero h1 { max-width:620px; font-size:clamp(44px,4.2vw,56px); line-height:1.04; letter-spacing:-.04em; }
      .home-hero h1 span { color:#68172f; }
      .home-hero-description { max-width:560px; font-size:15px; line-height:1.7; }
      .home-primary-cta,.home-reference-secondary { min-height:46px; padding:0 20px!important; font-size:12px; }
      .home-small-label,.home-section-heading>span,.home-section-label { font-size:10px; }
      .home-occasion-chip { padding:8px 12px; font-size:11px; }
      .home-cart-card { border-radius:18px; box-shadow:0 18px 45px rgba(69,40,48,.09); }
      .home-cart-prompt p { font-size:12px; }
      .home-cart-heading h3 { font-size:21px; }
      .home-cart-budget strong { font-size:11px; }
      .home-preview-item { grid-template-columns:60px minmax(0,1fr) auto; gap:12px; padding:12px 0; }
      .home-preview-image { position:relative; width:60px; height:66px; overflow:hidden; border-radius:10px; background:#f4efed; }
      .home-preview-image img { width:100%; height:100%; display:block; object-fit:cover; }
      .home-preview-image button { position:absolute; top:5px; right:5px; width:23px; height:23px; display:grid; place-items:center; padding:0; border:0; border-radius:999px; background:rgba(255,255,255,.88); color:#68172f; cursor:pointer; }
      .home-preview-info span { font-size:8px; }
      .home-preview-info>strong { font-size:11px; }
      .home-preview-info small,.home-add-makeup small { font-size:9px; }
      .home-preview-price,.home-add-makeup strong { font-size:10px; }
      .home-value-grid { gap:0; }
      .home-feature { min-height:132px; padding:26px 22px; }
      .home-feature strong { font-size:12px; }
      .home-feature p { font-size:10px; line-height:1.6; }
      .home-section-heading h2 { font-size:clamp(32px,3.3vw,44px); line-height:1.08; }
      .home-section-heading p { font-size:13px; }
      .home-journey-card { min-height:210px; }
      .home-journey-card h3 { font-size:18px; }
      .home-journey-card p { font-size:11px; line-height:1.65; }
      .home-inspiration { padding:92px 0; border-top:1px solid #eee2df; background:#f6f0ed; }
      .home-inspiration-grid { display:grid; grid-template-columns:minmax(260px,.72fr) minmax(0,1.28fr); gap:64px; align-items:center; }
      .home-inspiration-copy { max-width:430px; }
      .home-inspiration-copy h2 { margin:12px 0 16px; font-family:Georgia,"Times New Roman",serif; font-size:clamp(32px,3.5vw,46px); line-height:1.06; letter-spacing:-.035em; }
      .home-inspiration-copy p { margin:0; color:var(--muted); font-size:13px; line-height:1.7; }
      .home-look-grid { display:grid; grid-template-columns:1.15fr .85fr; grid-template-rows:repeat(2,210px); gap:12px; }
      .home-look-card { position:relative; margin:0; overflow:hidden; border-radius:18px; background:#ddd; }
      .home-look-large { grid-row:1 / span 2; }
      .home-look-card img { width:100%; height:100%; object-fit:cover; display:block; transition:transform .35s ease; }
      .home-look-card:hover img { transform:scale(1.035); }
      .home-look-card:after { content:""; position:absolute; inset:45% 0 0; background:linear-gradient(transparent,rgba(20,8,11,.68)); pointer-events:none; }
      .home-look-card figcaption { position:absolute; z-index:2; left:18px; right:18px; bottom:17px; display:grid; gap:3px; color:white; }
      .home-look-card figcaption span { font-size:9px; font-weight:800; letter-spacing:.12em; opacity:.78; }
      .home-look-card figcaption strong { font-family:Georgia,"Times New Roman",serif; font-size:19px; }
      .home-experience-copy h2 { font-size:clamp(32px,3.5vw,46px); line-height:1.05; }
      .home-experience-copy>p { font-size:13px; }
      .home-check-row { font-size:12px; }
      .home-inline-link { font-size:12px; }
      .home-user-message { font-size:12px; }
      .home-ai-message strong { font-size:14px; }
      .home-ai-message p { font-size:11px; }
      .home-plan-mini span { font-size:9px; }
      .home-plan-mini strong { font-size:11px; }
      .home-final-cta h2 { font-size:clamp(30px,3.2vw,42px); }
      .home-final-cta p { font-size:12px; }
      .home-final-button { min-height:46px; font-size:12px; }
      @media(max-width:980px){ .home-hero-grid{gap:42px}.home-inspiration-grid{grid-template-columns:1fr;gap:36px}.home-inspiration-copy{max-width:620px}.home-look-grid{grid-template-rows:repeat(2,190px)} }
      @media(max-width:780px){ .home-hero-grid{padding:52px 0}.home-hero h1{font-size:clamp(38px,8vw,48px)}.home-hero-description{font-size:14px}.home-look-grid{grid-template-columns:1fr 1fr;grid-template-rows:340px 180px}.home-look-large{grid-column:1 / span 2;grid-row:auto}.home-experience{padding:78px 0}.home-inspiration{padding:78px 0} }
      @media(max-width:560px){ .home-hero-grid{gap:34px;padding:36px 0 48px}.home-hero h1{font-size:clamp(34px,10vw,40px);line-height:1.06}.home-hero-description{margin-top:18px;font-size:13px}.home-hero-actions{gap:10px}.home-cart-heading{gap:8px}.home-preview-item{grid-template-columns:54px minmax(0,1fr);}.home-preview-image{width:54px;height:60px}.home-preview-price{grid-column:2}.home-value-grid{border-top:1px solid #eadeda}.home-feature{min-height:auto;padding:20px 4px}.home-section-heading h2,.home-inspiration-copy h2,.home-experience-copy h2{font-size:32px}.home-look-grid{grid-template-columns:1fr;grid-template-rows:300px 210px 210px}.home-look-large{grid-column:auto}.home-journey-card{min-height:auto}.home-final-cta{border-radius:16px}.home-final-cta h2{font-size:30px} }


      /* CONSISTENT TYPE SCALE + MORE ENGAGING COMMERCE STORYTELLING */
      .home-page { --body-size:13px; --small-size:11px; --micro-size:10px; }
      .home-hero-description,
      .home-section-heading p,
      .home-inspiration-copy p,
      .home-experience-copy>p,
      .home-flow-copy p,
      .home-final-cta p { font-size:var(--body-size); line-height:1.72; }
      .home-feature p,
      .home-check-row,
      .home-user-message,
      .home-ai-message p,
      .home-inline-link { font-size:var(--small-size); }
      .home-small-label,
      .home-section-heading>span,
      .home-section-label,
      .home-flow-copy small,
      .home-look-card figcaption span,
      .home-plan-mini span { font-size:var(--micro-size); }

      .home-how { padding:96px 0 104px; overflow:hidden; }
      .home-how-layout { display:grid; grid-template-columns:minmax(0,1.02fr) minmax(360px,.98fr); gap:54px; align-items:start; max-width:1120px; margin:42px auto 0; }
      .home-how-layout .home-ai-flow { margin:0; }
      .home-flow-visual { position:sticky; top:96px; padding:14px; border:1px solid #e5d7d4; border-radius:22px; background:rgba(255,255,255,.82); box-shadow:0 22px 55px rgba(68,31,41,.08); backdrop-filter:blur(12px); }
      .home-flow-visual-head { display:flex; align-items:flex-end; justify-content:space-between; gap:18px; padding:9px 8px 14px; }
      .home-flow-visual-head span { color:#9a7a82; font-size:var(--micro-size); font-weight:800; letter-spacing:.12em; }
      .home-flow-visual-head strong { color:#472f35; font-family:Georgia,"Times New Roman",serif; font-size:16px; font-weight:600; }
      .home-flow-image-grid { display:grid; grid-template-columns:1.08fr .92fr; grid-template-rows:repeat(3,108px); gap:9px; }
      .home-flow-image-grid figure { position:relative; margin:0; overflow:hidden; border-radius:14px; background:#eee5e2; }
      .home-flow-image-main { grid-row:1 / span 3; }
      .home-flow-image-grid img { width:100%; height:100%; display:block; object-fit:cover; transition:transform .45s ease; }
      .home-flow-image-grid figure:hover img { transform:scale(1.045); }
      .home-flow-image-grid figure:after { content:""; position:absolute; inset:55% 0 0; background:linear-gradient(transparent,rgba(21,9,12,.62)); }
      .home-flow-image-grid figcaption { position:absolute; z-index:2; left:11px; bottom:9px; color:#fff; font-size:10px; font-weight:800; letter-spacing:.03em; }
      .home-flow-result { display:grid; grid-template-columns:auto 1fr auto; align-items:center; gap:10px; margin-top:10px; padding:12px 13px; border:1px solid #eadfdb; border-radius:14px; background:#fff9f6; }
      .home-flow-result-dot { width:8px; height:8px; border-radius:50%; background:#68172f; box-shadow:0 0 0 6px rgba(104,23,47,.08); }
      .home-flow-result div { display:grid; gap:2px; }
      .home-flow-result small { color:#9a7a82; font-size:8px; font-weight:800; letter-spacing:.11em; }
      .home-flow-result strong { color:#4d343a; font-size:12px; }
      .home-flow-result>span:last-child { color:#7e666d; font-size:9px; font-weight:700; }

      .home-inspiration-copy .home-inline-link,
      .home-experience-copy .home-inline-link { margin-top:22px; }
      .home-look-card { box-shadow:0 12px 35px rgba(56,31,37,.08); }
      .home-look-card figcaption strong { font-size:18px; }
      .home-conversation-card { position:relative; overflow:hidden; box-shadow:0 20px 55px rgba(68,31,41,.08); }
      .home-conversation-card:before { content:""; position:absolute; width:180px; height:180px; right:-75px; top:-90px; border-radius:50%; background:radial-gradient(circle,rgba(184,135,70,.16),transparent 68%); pointer-events:none; }
      .home-user-message { max-width:88%; }
      .home-ai-message { border:1px solid #eadfdb; background:#fffaf8; }
      .home-plan-mini { border-top:1px solid #eadfdb; }
      .home-final-cta { box-shadow:0 22px 60px rgba(68,31,41,.12); }

      @media(max-width:980px){
        .home-how-layout { grid-template-columns:1fr; gap:34px; }
        .home-flow-visual { position:relative; top:auto; max-width:680px; width:100%; margin:0 auto; }
      }
      @media(max-width:560px){
        .home-page { --body-size:14px; --small-size:12px; --micro-size:11px; }
        .home-how { padding:76px 0 82px; }
        .home-how-layout { margin-top:30px; }
        .home-flow-visual { padding:10px; border-radius:17px; }
        .home-flow-visual-head { align-items:flex-start; flex-direction:column; gap:5px; }
        .home-flow-image-grid { grid-template-rows:repeat(3,86px); gap:7px; }
        .home-flow-result { grid-template-columns:auto 1fr; }
        .home-flow-result>span:last-child { grid-column:2; }
      }

      /* GUIDED LOOK FLOW — subtle motion, product-led storytelling */
      .home-ai-flow { position:relative; max-width:100%; margin:0 auto; display:grid; gap:12px; }
      .home-flow-rail { position:absolute; left:30px; top:32px; bottom:32px; width:2px; overflow:hidden; border-radius:99px; background:#eadeda; }
      .home-flow-rail span { display:block; width:100%; height:38%; border-radius:inherit; background:linear-gradient(#68172f,#b88746); animation:homeFlowRail 4.8s ease-in-out infinite; }
      .home-flow-step { position:relative; display:grid; grid-template-columns:62px minmax(0,1fr); gap:18px; align-items:center; min-height:118px; padding:18px 20px 18px 0; border:1px solid #e8dcda; border-radius:18px; background:rgba(255,253,251,.88); transition:transform .25s ease,border-color .25s ease,box-shadow .25s ease; }
      .home-flow-step:hover { transform:translateX(5px); border-color:#d9c0c6; box-shadow:0 16px 38px rgba(68,31,41,.06); }
      .home-flow-node { position:relative; z-index:2; display:grid; place-items:center; }
      .home-flow-node>span { width:44px; height:44px; display:grid; place-items:center; border:1px solid #dec9ce; border-radius:14px; background:#fffaf8; color:#68172f; box-shadow:0 0 0 7px #fffaf7; }
      .home-flow-copy small { color:#9c7c84; font-size:var(--micro-size); font-weight:800; letter-spacing:.12em; }
      .home-flow-copy h3 { margin:5px 0 6px; font-family:Georgia,"Times New Roman",serif; font-size:19px; line-height:1.18; }
      .home-flow-copy p { max-width:680px; margin:0; color:var(--muted); font-size:var(--body-size); line-height:1.65; }
      .home-flow-example { width:fit-content; max-width:100%; display:flex; align-items:center; gap:7px; margin-top:10px; padding:7px 10px; border-radius:999px; background:#f7efec; color:#6b4c54; font-size:var(--small-size); font-weight:700; }
      .home-flow-pulse { width:6px; height:6px; flex:0 0 auto; border-radius:50%; background:#68172f; animation:homeFlowPulse 1.8s ease-out infinite; }
      @keyframes homeFlowRail { 0%{transform:translateY(-105%)} 45%,55%{transform:translateY(165%)} 100%{transform:translateY(370%)} }
      @keyframes homeFlowPulse { 0%{box-shadow:0 0 0 0 rgba(104,23,47,.28)} 70%{box-shadow:0 0 0 7px rgba(104,23,47,0)} 100%{box-shadow:0 0 0 0 rgba(104,23,47,0)} }
      .home-cart-card { animation:homeCartFloat 6s ease-in-out infinite; }
      @keyframes homeCartFloat { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-7px)} }
      .home-preview-item { transition:transform .2s ease,background .2s ease; border-radius:10px; }
      .home-preview-item:hover { transform:translateX(4px); background:#fcf7f5; }
      .home-primary-cta svg,.home-final-button svg { transition:transform .2s ease; }
      .home-primary-cta:hover svg,.home-final-button:hover svg { transform:rotate(10deg) scale(1.08); }
      @media(max-width:560px){ .home-flow-step{grid-template-columns:52px minmax(0,1fr);gap:10px;padding:17px 14px 17px 0}.home-flow-rail{left:25px}.home-flow-node>span{width:38px;height:38px;border-radius:12px;box-shadow:0 0 0 6px #fffaf7}.home-flow-copy h3{font-size:18px}.home-flow-copy p{font-size:13px}.home-flow-example{border-radius:10px;font-size:11px} }
      @media(prefers-reduced-motion:reduce){ .home-flow-rail span,.home-flow-pulse,.home-cart-card{animation:none!important}.home-flow-step,.home-preview-item{transition:none!important} }

      @media (
        max-width: 380px
      ) {
        .home-hero h1 {
          font-size: 39px;
        }

        .home-preview-item {
          grid-template-columns:
            40px
            minmax(0, 1fr);
        }

        .home-preview-image {
          width: 40px;
          height: 40px;
        }

        .home-preview-price {
          grid-column: 2;
        }
      }

    `}</style>
  );
}
