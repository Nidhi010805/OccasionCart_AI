import {
  TriangleAlert,
} from "lucide-react";

export function RecoveryCard({
  title,
  message,
}: {
  title: string;
  message: string;
}) {
  return (
    <div
      className="oc-card"
      style={{
        padding: 18,
        display: "flex",
        gap: 10,
      }}
    >
      <TriangleAlert
        size={20}
      />

      <div>
        <strong>
          {title}
        </strong>

        <p
          style={{
            color:
              "var(--muted)",
            marginBottom: 0,
          }}
        >
          {message}
        </p>
      </div>
    </div>
  );
}