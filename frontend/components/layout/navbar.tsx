import Link from "next/link";
import { Sparkles } from "lucide-react";

export function Navbar() {
  return (
    <header
      style={{
        borderBottom:
          "1px solid var(--border)",
        background:
          "rgba(255,250,247,0.88)",
        backdropFilter: "blur(14px)",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      <div
        className="oc-container"
        style={{
          height: 72,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 20,
        }}
      >
        <Link
          href="/"
          className="brand-serif"
          style={{
            fontSize: 27,
            fontWeight: 700,
            color: "var(--brand)",
            textDecoration: "none",
          }}
        >
          OccasionCart AI
        </Link>

        <nav
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
          }}
        >
          <Link
            href="/#how-it-works"
            style={{
              color: "var(--muted)",
              textDecoration: "none",
              fontSize: 14,
            }}
          >
            How it Works
          </Link>

          <Link
            href="/merchant"
            style={{
              color: "var(--muted)",
              textDecoration: "none",
              fontSize: 14,
            }}
          >
            For Merchants
          </Link>

          <Link
            href="/shop"
            className="oc-button-primary"
            style={{
              textDecoration: "none",
              padding: "10px 15px",
            }}
          >
            <Sparkles size={15} />
            Build My Look
          </Link>
        </nav>
      </div>
    </header>
  );
}