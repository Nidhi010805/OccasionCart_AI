import Link from "next/link";

export function Footer() {
  return (
    <footer
      style={{
        borderTop:
          "1px solid var(--border)",
        marginTop: 80,
        background: "#f2ebe7",
      }}
    >
      <div
        className="oc-container"
        style={{
          minHeight: 100,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 20,
          flexWrap: "wrap",
        }}
      >
        <div
          className="brand-serif"
          style={{
            color: "var(--brand)",
            fontWeight: 700,
            fontSize: 20,
          }}
        >
          OccasionCart AI
        </div>

        <div
          style={{
            display: "flex",
            gap: 18,
            fontSize: 13,
          }}
        >
          <Link href="/shop">
            Shop with AI
          </Link>

          <Link href="/merchant">
            Merchant Portal
          </Link>

          <span>
            Secure commerce, bounded by policy.
          </span>
        </div>
      </div>
    </footer>
  );
}