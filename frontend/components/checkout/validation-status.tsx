import {
  CheckCircle2,
  LoaderCircle,
  TriangleAlert,
} from "lucide-react";

export function ValidationStatus({
  state,
}: {
  state:
    | "loading"
    | "valid"
    | "invalid";
}) {
  const content =
    state === "loading"
      ? {
          icon: (
            <LoaderCircle
              size={20}
            />
          ),
          title:
            "Validating cart",
        }
      : state === "valid"
        ? {
            icon: (
              <CheckCircle2
                size={20}
              />
            ),
            title:
              "Ready for payment",
          }
        : {
            icon: (
              <TriangleAlert
                size={20}
              />
            ),
            title:
              "Checkout paused",
          };

  return (
    <div
      className="oc-card"
      style={{
        padding: 18,
        display: "flex",
        gap: 10,
        alignItems: "center",
      }}
    >
      {content.icon}

      <strong>
        {content.title}
      </strong>
    </div>
  );
}