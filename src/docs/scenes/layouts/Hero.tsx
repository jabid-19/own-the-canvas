import type { SceneProps } from "../types";

export function Hero({ title, text, cta, solid, ink, paper, veil, onAction, children }: SceneProps) {
  return (
    <div style={{ position: "relative", height: 360, overflow: "hidden", background: "#111" }}>
      {children}
      <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", padding: 20, pointerEvents: "none" }}>
        {/* the soft-edged patch keeps the text readable over a moving background */}
        <div
          style={{
            pointerEvents: "auto",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
            padding: "8px 16px",
            textAlign: "center",
            color: ink,
            borderRadius: 24,
            background: veil,
            boxShadow: `0 0 32px 24px ${veil}`,
          }}
        >
          <h2 data-otc-solid={solid} style={{ margin: 0, fontSize: "clamp(26px, 5vw, 44px)", lineHeight: 1.1 }}>
            {title}
          </h2>
          <p style={{ margin: 0, fontSize: 16 }}>{text}</p>
          <button
            type="button"
            onClick={onAction}
            style={{ minHeight: 44, padding: "0 22px", border: 0, borderRadius: 8, font: "inherit", fontWeight: 700, color: paper, background: ink, cursor: "pointer" }}
          >
            {cta}
          </button>
        </div>
      </div>
    </div>
  );
}
