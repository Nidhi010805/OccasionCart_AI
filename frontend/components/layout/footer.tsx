"use client";

import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Mail,
} from "lucide-react";

const FOOTER_LINK_GROUPS = [
  {
    label: "SHOP",
    links: [
      { href: "/shop", label: "Build My Look" },
      { href: "/shop/cart", label: "My Cart" },
    ],
  },
  {
    label: "MERCHANT",
    links: [
      { href: "/merchant", label: "Merchant Portal" },
      { href: "/merchant/analytics", label: "Analytics" },
    ],
  },
];

const TRUST_STATS = [
  { value: "100%", label: "Human-approved carts" },
  { value: "0", label: "Auto-charges without you" },
];

export function Footer() {
  return (
    <footer className="oc-footer">
      <div className="oc-container oc-footer-inner">
        {/* BRAND */}
        <div className="oc-footer-brand">
          <div className="oc-footer-logo">
            <ShoppingBag size={20} strokeWidth={1.8} />
          </div>

          <div className="oc-footer-brand-content">
            <div className="oc-footer-brand-name">OccasionCart</div>

            <p>
              Occasion shopping made effortless — catalog-backed
              products, thoughtful curation, and final approval
              always in your hands.
            </p>

            {/* Micro-stats strip — quick trust signal, no repeated markup */}
            <div className="oc-footer-stats">
              {TRUST_STATS.map((stat) => (
                <div className="oc-footer-stat" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* LINKS */}
        <div className="oc-footer-links">
          {FOOTER_LINK_GROUPS.map((group) => (
            <div className="oc-footer-link-group" key={group.label}>
              <span className="oc-footer-label">{group.label}</span>
              {group.links.map((link) => (
                <Link href={link.href} key={link.href}>
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </div>

        {/* TRUST CARD */}
        <div className="oc-footer-trust">
          <div className="oc-footer-trust-top">
            <div className="oc-footer-trust-icon">
              <ShieldCheck size={20} strokeWidth={1.8} />
            </div>
            <span>SHOP WITH CONFIDENCE</span>
          </div>

          <strong>Human-approved commerce</strong>

          <p>
            We help you discover, compare, and refine. Your final
            cart stays under your control before checkout.
          </p>

          <Link href="/shop" className="oc-footer-cta">
            <Sparkles size={15} />
            <span>Start shopping</span>
            <ArrowRight className="oc-footer-arrow" size={15} />
          </Link>
        </div>
      </div>

      {/* NEWSLETTER STRIP — new addition, sits between main grid and bottom bar */}
      <div className="oc-footer-newsletter">
        <div className="oc-container oc-footer-newsletter-inner">
          <div className="oc-footer-newsletter-copy">
            <Mail size={16} strokeWidth={1.8} />
            <span>Get early access to new drops and occasion picks</span>
          </div>

          <form
            className="oc-footer-newsletter-form"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="you@email.com"
              required
              aria-label="Email address"
            />
            <button type="submit">
              Notify me
              <ArrowRight size={14} />
            </button>
          </form>
        </div>
      </div>

      <div className="oc-footer-bottom">
        <div className="oc-container">
          <span>© 2026 OccasionCart</span>
          <div className="oc-footer-bottom-trust">
            <ShieldCheck size={13} />
            Secure commerce, bounded by policy.
          </div>
        </div>
      </div>

      <style jsx global>{`
        .oc-footer {
          --oc-heading: #471322;
          --oc-heading-dark: #42111f;
          --oc-text-muted: #79666b;
          --oc-text-soft: #7a666c;
          --oc-link: #5d454c;
          --oc-label: #987680;
          --oc-label-alt: #9a717d;
          --oc-bottom-text: #887277;
          --oc-cta-bg: #541426;
          --oc-cta-bg-hover: #681a31;
          --oc-border: rgba(93, 44, 58, 0.12);
          --oc-border-soft: rgba(95, 53, 63, 0.1);
          --oc-trust-border: rgba(126, 75, 90, 0.18);
          --oc-shadow: rgba(75, 23, 40, 0.055);
          --oc-shadow-hover: rgba(75, 23, 40, 0.08);
          --oc-font-serif: Georgia, "Times New Roman", serif;

          margin-top: 96px;
          border-top: 1px solid var(--oc-border);
          background: radial-gradient(
              circle at 85% 15%,
              rgba(137, 56, 81, 0.06),
              transparent 28%
            ),
            linear-gradient(180deg, #fbf6f3 0%, #f4eae6 100%);
        }

        .oc-footer-inner {
          min-height: 280px;
          display: grid;
          grid-template-columns: minmax(0, 1.2fr) minmax(250px, 0.75fr)
            minmax(300px, 0.9fr);
          gap: 56px;
          align-items: start;
          padding-top: 56px;
          padding-bottom: 52px;
        }

        /* BRAND */
        .oc-footer-brand {
          display: flex;
          align-items: flex-start;
          gap: 15px;
        }

        .oc-footer-logo {
          width: 46px;
          height: 46px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          border: 1px solid #dec9ce;
          border-radius: 14px;
          background: linear-gradient(145deg, #fffdfc, #f8ece9);
          color: var(--brand);
          box-shadow: 0 8px 24px rgba(76, 20, 37, 0.07);
        }

        .oc-footer-brand-content {
          padding-top: 2px;
        }

        .oc-footer-brand-name {
          font-family: var(--oc-font-serif);
          font-size: 26px;
          line-height: 1.1;
          font-weight: 600;
          letter-spacing: -0.025em;
          color: var(--oc-heading);
        }

        .oc-footer-brand p {
          max-width: 390px;
          margin: 13px 0 0;
          color: var(--oc-text-muted);
          font-size: 13.5px;
          line-height: 1.75;
          letter-spacing: -0.005em;
        }

        /* MICRO-STATS */
        .oc-footer-stats {
          display: flex;
          gap: 24px;
          margin-top: 20px;
          padding-top: 18px;
          border-top: 1px dashed rgba(93, 44, 58, 0.16);
        }

        .oc-footer-stat {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .oc-footer-stat strong {
          font-family: var(--oc-font-serif);
          font-size: 20px;
          font-weight: 700;
          color: var(--oc-heading-dark);
          line-height: 1;
        }

        .oc-footer-stat span {
          font-size: 11px;
          color: var(--oc-label);
          letter-spacing: 0.01em;
        }

        /* LINKS */
        .oc-footer-links {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 34px;
        }

        .oc-footer-link-group {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 13px;
        }

        .oc-footer-label {
          margin-bottom: 4px;
          color: var(--oc-label);
          font-size: 10px;
          line-height: 1;
          font-weight: 800;
          letter-spacing: 0.15em;
        }

        .oc-footer-links a {
          position: relative;
          width: fit-content;
          color: var(--oc-link);
          text-decoration: none;
          font-size: 13px;
          line-height: 1.45;
          font-weight: 500;
          transition: color 160ms ease, transform 160ms ease;
        }

        .oc-footer-links a::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -4px;
          width: 0;
          height: 1px;
          background: var(--brand);
          transition: width 180ms ease;
        }

        .oc-footer-links a:hover {
          color: var(--brand);
          transform: translateX(2px);
        }

        .oc-footer-links a:hover::after {
          width: 100%;
        }

        /* TRUST CARD */
        .oc-footer-trust {
          padding: 22px;
          border: 1px solid var(--oc-trust-border);
          border-radius: 18px;
          background: linear-gradient(
            145deg,
            rgba(255, 253, 252, 0.92),
            rgba(255, 248, 246, 0.72)
          );
          box-shadow: 0 14px 40px var(--oc-shadow);
          transition: transform 180ms ease, box-shadow 180ms ease;
        }

        .oc-footer-trust:hover {
          transform: translateY(-2px);
          box-shadow: 0 18px 45px var(--oc-shadow-hover);
        }

        .oc-footer-trust-top {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 14px;
        }

        .oc-footer-trust-top > span {
          color: var(--oc-label-alt);
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 0.13em;
        }

        .oc-footer-trust-icon {
          width: 38px;
          height: 38px;
          display: grid;
          place-items: center;
          border-radius: 11px;
          background: var(--brand-soft);
          color: var(--brand);
        }

        .oc-footer-trust strong {
          display: block;
          font-family: var(--oc-font-serif);
          color: var(--oc-heading-dark);
          font-size: 20px;
          line-height: 1.25;
          font-weight: 500;
          letter-spacing: -0.02em;
        }

        .oc-footer-trust p {
          margin: 9px 0 0;
          color: var(--oc-text-soft);
          font-size: 12.5px;
          line-height: 1.65;
        }

        /* CTA */
        .oc-footer-cta {
          width: fit-content;
          margin-top: 18px;
          padding: 10px 14px;
          display: inline-flex;
          align-items: center;
          gap: 7px;
          border: 1px solid rgba(106, 28, 51, 0.14);
          border-radius: 10px;
          background: var(--oc-cta-bg);
          color: #fff;
          text-decoration: none;
          font-size: 11.5px;
          line-height: 1;
          font-weight: 700;
          box-shadow: 0 7px 18px rgba(84, 20, 38, 0.15);
          transition: background 160ms ease, transform 160ms ease,
            box-shadow 160ms ease;
        }

        .oc-footer-cta:hover {
          background: var(--oc-cta-bg-hover);
          transform: translateY(-1px);
          box-shadow: 0 10px 24px rgba(84, 20, 38, 0.2);
        }

        .oc-footer-arrow {
          transition: transform 160ms ease;
        }

        .oc-footer-cta:hover .oc-footer-arrow {
          transform: translateX(3px);
        }

        /* NEWSLETTER STRIP */
        .oc-footer-newsletter {
          border-top: 1px solid var(--oc-border);
          background: linear-gradient(90deg, #4a1120, #6a1c33);
        }

        .oc-footer-newsletter-inner {
          min-height: 74px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding-top: 18px;
          padding-bottom: 18px;
        }

        .oc-footer-newsletter-copy {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: #fbe8ec;
          font-size: 13px;
          font-weight: 500;
        }

        .oc-footer-newsletter-form {
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }

        .oc-footer-newsletter-form input {
          width: 210px;
          padding: 9px 12px;
          border: 1px solid rgba(255, 255, 255, 0.22);
          border-radius: 9px;
          background: rgba(255, 255, 255, 0.08);
          color: #fff;
          font-size: 12.5px;
          outline: none;
          transition: border-color 160ms ease, background 160ms ease;
        }

        .oc-footer-newsletter-form input::placeholder {
          color: rgba(255, 255, 255, 0.5);
        }

        .oc-footer-newsletter-form input:focus {
          border-color: rgba(255, 255, 255, 0.55);
          background: rgba(255, 255, 255, 0.13);
        }

        .oc-footer-newsletter-form button {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 9px 14px;
          border: none;
          border-radius: 9px;
          background: #fff;
          color: #541426;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          transition: transform 160ms ease, box-shadow 160ms ease;
        }

        .oc-footer-newsletter-form button:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.18);
        }

        /* BOTTOM */
        .oc-footer-bottom {
          border-top: 1px solid var(--oc-border-soft);
          background: rgba(255, 255, 255, 0.16);
        }

        .oc-footer-bottom > div {
          min-height: 62px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
          color: var(--oc-bottom-text);
          font-size: 11px;
          line-height: 1.4;
        }

        .oc-footer-bottom-trust {
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }

        /* TABLET */
        @media (max-width: 980px) {
          .oc-footer-inner {
            grid-template-columns: minmax(0, 1fr) minmax(260px, 0.8fr);
            gap: 40px;
          }
          .oc-footer-links {
            grid-column: 1;
            grid-row: 2;
          }
          .oc-footer-trust {
            grid-column: 2;
            grid-row: 1 / span 2;
          }
        }

        /* MOBILE */
        @media (max-width: 700px) {
          .oc-footer {
            margin-top: 72px;
          }
          .oc-footer-inner {
            min-height: 0;
            grid-template-columns: 1fr;
            gap: 34px;
            padding-top: 40px;
            padding-bottom: 36px;
          }
          .oc-footer-brand,
          .oc-footer-links,
          .oc-footer-trust {
            grid-column: auto;
            grid-row: auto;
          }
          .oc-footer-brand-name {
            font-size: 24px;
          }
          .oc-footer-brand p {
            font-size: 13px;
          }
          .oc-footer-stats {
            gap: 20px;
          }
          .oc-footer-links {
            max-width: 400px;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 28px;
          }
          .oc-footer-trust {
            padding: 20px;
          }
          .oc-footer-trust strong {
            font-size: 19px;
          }
          .oc-footer-newsletter-inner {
            justify-content: center;
            text-align: center;
          }
          .oc-footer-newsletter-form input {
            width: 160px;
          }
          .oc-footer-bottom > div {
            min-height: 76px;
            flex-direction: column;
            align-items: flex-start;
            justify-content: center;
            gap: 6px;
            font-size: 10.5px;
          }
        }

        @media (max-width: 420px) {
          .oc-footer-brand {
            gap: 12px;
          }
          .oc-footer-logo {
            width: 42px;
            height: 42px;
          }
          .oc-footer-brand-name {
            font-size: 22px;
          }
          .oc-footer-links {
            grid-template-columns: 1fr 1fr;
          }
          .oc-footer-cta {
            width: 100%;
            justify-content: center;
            padding: 12px 15px;
          }
          .oc-footer-newsletter-form {
            flex-direction: column;
            width: 100%;
          }
          .oc-footer-newsletter-form input,
          .oc-footer-newsletter-form button {
            width: 100%;
            justify-content: center;
          }
        }

        @media (max-width: 350px) {
          .oc-footer-links {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </footer>
  );
}