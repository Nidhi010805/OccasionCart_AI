"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import {
  ArrowRight,
  Menu,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isShop = pathname.startsWith("/shop");
  const isMerchant = pathname.startsWith("/merchant");

  function closeMenu() {
    setMobileOpen(false);
  }

  return (
    <header className="oc-navbar">
      <div className="oc-container oc-navbar-inner">
        {/* BRAND */}
        <Link
          href="/"
          className="oc-navbar-brand"
          onClick={closeMenu}
        >
          <div className="oc-navbar-logo">
            <ShoppingBag
              size={19}
              strokeWidth={1.8}
            />
          </div>

          <div>
            <strong>OccasionCart</strong>
            
          </div>
        </Link>

        {/* DESKTOP NAV */}
        <nav className="oc-navbar-links">
          <Link
            href="/"
            className={
              pathname === "/" ? "active" : ""
            }
          >
            Home
          </Link>

          <Link href="/#how-it-works">
            How it works
          </Link>

          <Link
            href="/merchant"
            className={
              isMerchant ? "active" : ""
            }
          >
            For merchants
          </Link>
        </nav>

        {/* DESKTOP RIGHT SIDE */}
        <div className="oc-navbar-actions">
          

          <Link
            href="/shop"
            className={`oc-navbar-cta ${
              isShop ? "active" : ""
            }`}
          >
            <Sparkles size={15} />

            Build My Look

            <ArrowRight size={15} />
          </Link>
        </div>

        {/* MOBILE BUTTON */}
        <button
          type="button"
          className="oc-navbar-menu"
          aria-label={
            mobileOpen
              ? "Close navigation"
              : "Open navigation"
          }
          onClick={() =>
            setMobileOpen(
              (current) => !current
            )
          }
        >
          {mobileOpen ? (
            <X size={21} />
          ) : (
            <Menu size={21} />
          )}
        </button>
      </div>

      {/* MOBILE NAV */}
      {mobileOpen && (
        <div className="oc-navbar-mobile">
          <div className="oc-container">
            <nav>
              <Link
                href="/"
                onClick={closeMenu}
              >
                <span>Home</span>
                <ArrowRight size={16} />
              </Link>

              <Link
                href="/#how-it-works"
                onClick={closeMenu}
              >
                <span>How it works</span>
                <ArrowRight size={16} />
              </Link>

              <Link
                href="/merchant"
                onClick={closeMenu}
              >
                <span>For merchants</span>
                <ArrowRight size={16} />
              </Link>
            </nav>

            <Link
              href="/shop"
              className="oc-navbar-mobile-cta"
              onClick={closeMenu}
            >
              <Sparkles size={16} />

              Start AI Shopping

              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      )}

      <style jsx global>{`
        .oc-navbar {
          position: sticky;
          top: 0;
          z-index: 100;

          width: 100%;

          border-bottom: 1px solid
            rgba(95, 53, 63, 0.1);

          background: rgba(
            255,
            252,
            249,
            0.94
          );

          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);

          box-shadow: 0 4px 24px
            rgba(72, 28, 40, 0.035);
        }

        .oc-navbar-inner {
          height: 78px;

          display: flex;
          align-items: center;

          gap: 30px;
        }

        /* =========================
           BRAND
        ========================= */

        .oc-navbar-brand {
          flex-shrink: 0;

          display: inline-flex;
          align-items: center;

          gap: 11px;

          color: #4d1425;
          text-decoration: none;
        }

        .oc-navbar-logo {
          width: 40px;
          height: 40px;

          display: grid;
          place-items: center;

          border: 1px solid #dfc8cd;
          border-radius: 11px;

          background: linear-gradient(
            145deg,
            #fff9f8,
            #f5e6e9
          );

          color: #681e35;

          box-shadow: 0 5px 14px
            rgba(82, 19, 38, 0.07);
        }

        .oc-navbar-brand
          > div:last-child {
          display: flex;
          align-items: baseline;

          gap: 5px;
        }

        .oc-navbar-brand strong {
          font-family: Georgia,
            "Times New Roman", serif;

          font-size: 23px;
          line-height: 1;

          font-weight: 600;

          letter-spacing: -0.025em;
        }

        .oc-navbar-brand span {
          color: #9a6673;

          font-size: 10px;
          line-height: 1;

          font-weight: 800;

          letter-spacing: 0.12em;
        }

        /* =========================
           CENTER NAVIGATION
        ========================= */

        .oc-navbar-links {
          display: flex;
          align-items: center;

          gap: 7px;

          margin-left: 24px;
        }

        .oc-navbar-links a {
          position: relative;

          padding: 10px 13px;

          border-radius: 9px;

          color: #6d5960;
          text-decoration: none;

          font-size: 14px;
          line-height: 1.2;

          font-weight: 600;

          transition:
            color 150ms ease,
            background 150ms ease;
        }

        .oc-navbar-links a:hover {
          color: #5b1429;
          background: #faf1f2;
        }

        .oc-navbar-links a.active {
          color: #5b1429;
          background: #f8edef;
        }

        .oc-navbar-links
          a.active::after {
          content: "";

          position: absolute;

          left: 50%;
          bottom: 3px;

          width: 18px;
          height: 2px;

          transform: translateX(-50%);

          border-radius: 999px;

          background: #6f2038;
        }

        /* =========================
           RIGHT SIDE
        ========================= */

        .oc-navbar-actions {
          margin-left: auto;

          display: flex;
          align-items: center;

          gap: 14px;
        }

        .oc-navbar-ai {
          display: inline-flex;
          align-items: center;

          gap: 7px;

          color: #7c686f;

          font-size: 12px;
          line-height: 1;

          font-weight: 650;

          white-space: nowrap;
        }

        .oc-navbar-ai > span {
          width: 7px;
          height: 7px;

          flex-shrink: 0;

          border-radius: 999px;

          background: #4c9966;

          box-shadow: 0 0 0 3px
            rgba(76, 153, 102, 0.1);
        }

        .oc-navbar-cta {
          min-height: 44px;

          padding: 0 18px;

          display: inline-flex;
          align-items: center;
          justify-content: center;

          gap: 8px;

          border: 1px solid #61172e;
          border-radius: 11px;

          background: linear-gradient(
            135deg,
            #721f39,
            #521326
          );

          color: #ffffff;
          text-decoration: none;

          font-size: 13px;
          line-height: 1;

          font-weight: 750;

          white-space: nowrap;

          box-shadow: 0 7px 18px
            rgba(82, 19, 38, 0.15);

          transition:
            transform 150ms ease,
            box-shadow 150ms ease;
        }

        .oc-navbar-cta:hover {
          transform: translateY(-1px);

          box-shadow: 0 10px 23px
            rgba(82, 19, 38, 0.2);
        }

        .oc-navbar-cta.active {
          box-shadow:
            0 0 0 3px
              rgba(112, 31, 57, 0.1),
            0 8px 20px
              rgba(82, 19, 38, 0.16);
        }

        /* =========================
           MOBILE BUTTON
        ========================= */

        .oc-navbar-menu {
          display: none;

          width: 42px;
          height: 42px;

          margin-left: auto;

          border: 1px solid #e4d5d2;
          border-radius: 10px;

          background: #fffaf8;
          color: #5b1429;

          cursor: pointer;

          place-items: center;
        }

        /* =========================
           MOBILE MENU
        ========================= */

        .oc-navbar-mobile {
          display: none;

          border-top: 1px solid #eee1de;

          background: rgba(
            255,
            252,
            249,
            0.98
          );

          box-shadow: 0 16px 35px
            rgba(66, 26, 37, 0.08);
        }

        .oc-navbar-mobile > div {
          padding-top: 12px;
          padding-bottom: 16px;
        }

        .oc-navbar-mobile nav {
          display: grid;
        }

        .oc-navbar-mobile nav a {
          min-height: 50px;

          display: flex;
          align-items: center;
          justify-content: space-between;

          border-bottom: 1px solid
            #f0e5e2;

          color: #5b4249;
          text-decoration: none;

          font-size: 14px;
          font-weight: 650;
        }

        .oc-navbar-mobile nav a:hover {
          color: var(--brand);
        }

        .oc-navbar-mobile-cta {
          min-height: 48px;

          margin-top: 14px;
          padding: 0 16px;

          display: flex;
          align-items: center;
          justify-content: center;

          gap: 8px;

          border-radius: 11px;

          background: linear-gradient(
            135deg,
            #721f39,
            #521326
          );

          color: #ffffff;
          text-decoration: none;

          font-size: 13px;
          font-weight: 750;
        }

        /* =========================
           RESPONSIVE
        ========================= */

        @media (max-width: 900px) {
          .oc-navbar-links {
            margin-left: 5px;
          }

          .oc-navbar-links a {
            padding: 9px 9px;
            font-size: 13px;
          }

          .oc-navbar-ai {
            display: none;
          }
        }

        @media (max-width: 820px) {
          .oc-navbar-inner {
            height: 72px;
          }

          .oc-navbar-links,
          .oc-navbar-actions {
            display: none;
          }

          .oc-navbar-menu {
            display: grid;
          }

          .oc-navbar-mobile {
            display: block;
          }
        }

        @media (max-width: 480px) {
          .oc-navbar-inner {
            height: 66px;
          }

          .oc-navbar-logo {
            width: 36px;
            height: 36px;
          }

          .oc-navbar-brand strong {
            font-size: 20px;
          }

          .oc-navbar-brand span {
            font-size: 9px;
          }

          .oc-navbar-menu {
            width: 39px;
            height: 39px;
          }
        }
      `}</style>
    </header>
  );
}