import {
  formatINR,
} from "@/lib/utils/currency";

export function BudgetMeter({
  total,
  budget,
  remaining,
}: {
  total: number;
  budget: number;
  remaining: number;
}) {
  const percent = Math.min(
    100,
    Math.round(
      (total / budget) * 100
    )
  );

  return (
    <div
      className="oc-card"
      style={{ padding: 22 }}
    >
      <div
        style={{
          display: "flex",
          justifyContent:
            "space-between",
          alignItems: "end",
        }}
      >
        <div>
          <strong
            className="brand-serif"
            style={{
              fontSize: 30,
            }}
          >
            {formatINR(total)}
          </strong>

          <div
            style={{
              color: "var(--muted)",
              fontSize: 12,
            }}
          >
            of {formatINR(budget)}
          </div>
        </div>

        <strong>
          {percent}%
        </strong>
      </div>

      <div
        style={{
          marginTop: 14,
          height: 8,
          background: "#eadfda",
          borderRadius: 999,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${percent}%`,
            height: "100%",
            background:
              "var(--brand)",
          }}
        />
      </div>

      <div
        style={{
          marginTop: 12,
          color: "var(--success)",
          fontSize: 13,
        }}
      >
        {formatINR(
          remaining
        )}{" "}
        remaining
      </div>
    </div>
  );
}