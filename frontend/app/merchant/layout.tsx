"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  BarChart3,
  LayoutDashboard,
  ScrollText,
  Settings,
  Sparkles,
} from "lucide-react";

export default function MerchantLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <div className="merchant-shell">
      <aside className="merchant-sidebar">
        <div className="merchant-brand">
          <div className="merchant-brand-icon">
            <Sparkles size={18} />
          </div>

          <div>
            <strong>Merchant Portal</strong>
            <small>OccasionCart AI</small>
          </div>
        </div>

        <nav className="merchant-nav">
          <Link
            href="/merchant"
            className={isActive("/merchant") ? "active" : ""}
          >
            <LayoutDashboard size={17} />
            Dashboard
          </Link>

          <Link
            href="/merchant/analytics"
            className={isActive("/merchant/analytics") ? "active" : ""}
          >
            <BarChart3 size={17} />
            Analytics
          </Link>

          <Link
            href="/merchant/audit"
            className={isActive("/merchant/audit") ? "active" : ""}
          >
            <ScrollText size={17} />
            Audit Trail
          </Link>

          <Link
            href="/merchant/settings"
            className={isActive("/merchant/settings") ? "active" : ""}
          >
            <Settings size={17} />
            Settings
          </Link>
        </nav>

        <Link href="/shop" className="back-shopper">
          Back to shopper
        </Link>
      </aside>

      <div className="merchant-content">
        {children}
      </div>

      <style jsx global>{`
        .merchant-shell {
          min-height: 100vh;
          display: grid;
          grid-template-columns: 230px minmax(0, 1fr);
          background: #fbf7f4;
        }

        .merchant-sidebar {
          position: sticky;
          top: 0;
          height: 100vh;
          padding: 26px 16px;
          display: flex;
          flex-direction: column;
          background: #fffdfb;
          border-right: 1px solid var(--border);
        }

        .merchant-brand {
          display: flex;
          align-items: center;
          gap: 11px;
          padding: 0 8px 28px;
        }

        .merchant-brand-icon {
          width: 36px;
          height: 36px;
          display: grid;
          place-items: center;
          border-radius: 999px;
          background: var(--brand-soft);
          color: var(--brand);
          flex-shrink: 0;
        }

        .merchant-brand strong {
          display: block;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 17px;
          color: var(--brand);
        }

        .merchant-brand small {
          display: block;
          margin-top: 2px;
          color: var(--muted);
          font-size: 10px;
        }

        .merchant-nav {
          display: grid;
          gap: 6px;
        }

        .merchant-nav a {
          min-height: 42px;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 0 12px;
          border-radius: 9px;
          text-decoration: none;
          color: var(--muted);
          font-size: 13px;
          transition:
            background 160ms ease,
            color 160ms ease;
        }

        .merchant-nav a:hover {
          background: var(--brand-soft);
          color: var(--brand);
        }

        .merchant-nav a.active {
          background: #6f263c;
          color: white;
          font-weight: 700;
        }

        .back-shopper {
          margin-top: auto;
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 42px;
          border-radius: 9px;
          background: var(--brand);
          color: white;
          text-decoration: none;
          font-size: 12px;
          font-weight: 700;
        }

        .back-shopper:hover {
          background: var(--brand-hover);
        }

        .merchant-content {
          min-width: 0;
        }

        @media (max-width: 760px) {
          .merchant-shell {
            grid-template-columns: 1fr;
          }

          .merchant-sidebar {
            position: static;
            height: auto;
            width: 100%;
            padding: 12px 14px;
            flex-direction: row;
            align-items: center;
            overflow-x: auto;
          }

          .merchant-brand {
            padding: 0 16px 0 0;
            flex-shrink: 0;
          }

          .merchant-brand small {
            display: none;
          }

          .merchant-nav {
            display: flex;
            gap: 4px;
          }

          .merchant-nav a {
            white-space: nowrap;
          }

          .back-shopper {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}