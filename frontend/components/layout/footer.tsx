"use client";

import Link from "next/link";

import {
  ArrowRight,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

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
            <div className="oc-footer-brand-name">
              OccasionCart
              <span>AI</span>
            </div>

            <p>
              AI-powered occasion shopping with
              catalog-backed products, thoughtful
              curation, and final approval always
              in your hands.
            </p>
          </div>
        </div>

        {/* LINKS */}
        <div className="oc-footer-links">
          <div className="oc-footer-link-group">
            <span className="oc-footer-label">SHOP</span>

            <Link href="/shop">
              Build My Look
            </Link>

            <Link href="/shop/cart">
              My Cart
            </Link>
          </div>

          <div className="oc-footer-link-group">
            <span className="oc-footer-label">
              MERCHANT
            </span>

            <Link href="/merchant">
              Merchant Portal
            </Link>

            <Link href="/merchant/analytics">
              Analytics
            </Link>
          </div>
        </div>

        {/* TRUST CARD */}
        <div className="oc-footer-trust">
          <div className="oc-footer-trust-top">
            <div className="oc-footer-trust-icon">
              <ShieldCheck size={20} strokeWidth={1.8} />
            </div>

            <span>SHOP WITH CONFIDENCE</span>
          </div>

          <strong>
            Human-approved commerce
          </strong>

          <p>
            AI helps you discover, compare, and
            refine. Your final cart stays under
            your control before checkout.
          </p>

          <Link
            href="/shop"
            className="oc-footer-cta"
          >
            <Sparkles size={15} />

            <span>Start shopping</span>

            <ArrowRight
              className="oc-footer-arrow"
              size={15}
            />
          </Link>
        </div>
      </div>

      <div className="oc-footer-bottom">
        <div className="oc-container">
          <span>
            © 2026 OccasionCart AI
          </span>

          <div className="oc-footer-bottom-trust">
            <ShieldCheck size={13} />
            Secure commerce, bounded by policy.
          </div>
        </div>
      </div>

      <style jsx global>{`
        .oc-footer {
          margin-top: 96px;
          border-top: 1px solid rgba(93, 44, 58, 0.12);
          background:
            radial-gradient(
              circle at 85% 15%,
              rgba(137, 56, 81, 0.06),
              transparent 28%
            ),
            linear-gradient(
              180deg,
              #fbf6f3 0%,
              #f4eae6 100%
            );
        }

        .oc-footer-inner {
          min-height: 280px;

          display: grid;
          grid-template-columns:
            minmax(0, 1.2fr)
            minmax(250px, 0.75fr)
            minmax(300px, 0.9fr);

          gap: 56px;
          align-items: start;

          padding-top: 56px;
          padding-bottom: 52px;
        }

        /* =========================
           BRAND
        ========================= */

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

          background:
            linear-gradient(
              145deg,
              #fffdfc,
              #f8ece9
            );

          color: var(--brand);

          box-shadow:
            0 8px 24px rgba(76, 20, 37, 0.07);
        }

        .oc-footer-brand-content {
          padding-top: 2px;
        }

        .oc-footer-brand-name {
          display: flex;
          align-items: baseline;
          gap: 7px;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 26px;
          line-height: 1.1;
          font-weight: 600;
          letter-spacing: -0.025em;

          color: #471322;
        }

        .oc-footer-brand-name span {
          padding: 4px 6px;

          border-radius: 5px;

          background: rgba(116, 35, 59, 0.08);

          font-family:
            inherit;

          font-size: 9px;
          line-height: 1;
          font-weight: 800;
          letter-spacing: 0.12em;

          color: #91596a;
        }

        .oc-footer-brand p {
          max-width: 390px;

          margin: 13px 0 0;

          color: #79666b;

          font-size: 13.5px;
          line-height: 1.75;
          letter-spacing: -0.005em;
        }

        /* =========================
           LINKS
        ========================= */

        .oc-footer-links {
          display: grid;
          grid-template-columns:
            repeat(2, minmax(0, 1fr));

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

          color: #987680;

          font-size: 10px;
          line-height: 1;
          font-weight: 800;
          letter-spacing: 0.15em;
        }

        .oc-footer-links a {
          position: relative;

          width: fit-content;

          color: #5d454c;

          text-decoration: none;

          font-size: 13px;
          line-height: 1.45;
          font-weight: 500;

          transition:
            color 160ms ease,
            transform 160ms ease;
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

        /* =========================
           TRUST CARD
        ========================= */

        .oc-footer-trust {
          padding: 22px;

          border: 1px solid rgba(126, 75, 90, 0.18);
          border-radius: 18px;

          background:
            linear-gradient(
              145deg,
              rgba(255, 253, 252, 0.92),
              rgba(255, 248, 246, 0.72)
            );

          box-shadow:
            0 14px 40px rgba(75, 23, 40, 0.055);

          transition:
            transform 180ms ease,
            box-shadow 180ms ease;
        }

        .oc-footer-trust:hover {
          transform: translateY(-2px);

          box-shadow:
            0 18px 45px rgba(75, 23, 40, 0.08);
        }

        .oc-footer-trust-top {
          display: flex;
          align-items: center;
          gap: 10px;

          margin-bottom: 14px;
        }

        .oc-footer-trust-top > span {
          color: #9a717d;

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

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          color: #42111f;

          font-size: 20px;
          line-height: 1.25;
          font-weight: 500;
          letter-spacing: -0.02em;
        }

        .oc-footer-trust p {
          margin: 9px 0 0;

          color: #7a666c;

          font-size: 12.5px;
          line-height: 1.65;
        }

        /* =========================
           CTA
        ========================= */

        .oc-footer-cta {
          width: fit-content;

          margin-top: 18px;
          padding: 10px 14px;

          display: inline-flex;
          align-items: center;
          gap: 7px;

          border: 1px solid rgba(106, 28, 51, 0.14);
          border-radius: 10px;

          background: #541426;
          color: #fff;

          text-decoration: none;

          font-size: 11.5px;
          line-height: 1;
          font-weight: 700;

          box-shadow:
            0 7px 18px rgba(84, 20, 38, 0.15);

          transition:
            background 160ms ease,
            transform 160ms ease,
            box-shadow 160ms ease;
        }

        .oc-footer-cta:hover {
          background: #681a31;

          transform: translateY(-1px);

          box-shadow:
            0 10px 24px rgba(84, 20, 38, 0.2);
        }

        .oc-footer-arrow {
          transition: transform 160ms ease;
        }

        .oc-footer-cta:hover .oc-footer-arrow {
          transform: translateX(3px);
        }

        /* =========================
           BOTTOM
        ========================= */

        .oc-footer-bottom {
          border-top:
            1px solid rgba(95, 53, 63, 0.1);

          background:
            rgba(255, 255, 255, 0.16);
        }

        .oc-footer-bottom > div {
          min-height: 62px;

          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;

          color: #887277;

          font-size: 11px;
          line-height: 1.4;
        }

        .oc-footer-bottom-trust {
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }

        /* =========================
           TABLET
        ========================= */

        @media (max-width: 980px) {
          .oc-footer-inner {
            grid-template-columns:
              minmax(0, 1fr)
              minmax(260px, 0.8fr);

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

        /* =========================
           MOBILE
        ========================= */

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

          .oc-footer-links {
            max-width: 400px;

            grid-template-columns:
              repeat(2, minmax(0, 1fr));

            gap: 28px;
          }

          .oc-footer-trust {
            padding: 20px;
          }

          .oc-footer-trust strong {
            font-size: 19px;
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