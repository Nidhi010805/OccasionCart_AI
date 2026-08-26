"use client";

type Props = {
  value: string;
  loading?: boolean;
  onChange: (value: string) => void;
  onSubmit: () => void;
};

const suggestions = [
  "Jewellery aur premium karo",
  "Clutch cheaper kar do",
  "Footwear hata do",
];

export function RefinementChat({
  value,
  loading = false,
  onChange,
  onSubmit,
}: Props) {
  return (
    <div
      className="oc-card"
      style={{ padding: 24 }}
    >
      <h2
        style={{
          marginTop: 0,
          fontSize: 24,
        }}
      >
        Refine with AI
      </h2>

      <textarea
        value={value}
        onChange={(e) =>
          onChange(e.target.value)
        }
        rows={4}
        placeholder="Jewellery aur premium karo..."
        style={{
          width: "100%",
          border:
            "1px solid var(--border)",
          borderRadius: 12,
          padding: 14,
          resize: "vertical",
        }}
      />

      <div
        style={{
          display: "flex",
          gap: 8,
          flexWrap: "wrap",
          marginTop: 12,
        }}
      >
        {suggestions.map(
          (suggestion) => (
            <button
              key={suggestion}
              type="button"
              className="oc-chip"
              onClick={() =>
                onChange(suggestion)
              }
              style={{
                cursor: "pointer",
              }}
            >
              {suggestion}
            </button>
          )
        )}
      </div>

      <button
        className="oc-button-primary"
        style={{ marginTop: 14 }}
        disabled={
          loading || !value.trim()
        }
        onClick={onSubmit}
      >
        {loading
          ? "Updating..."
          : "Update My Look"}
      </button>
    </div>
  );
}