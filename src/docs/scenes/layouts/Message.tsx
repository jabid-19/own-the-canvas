import type { SceneProps } from "../types";

export function Message({ title, text, cta, solid, ink, paper, veil, children }: SceneProps) {
  return (
    <div style={{ position: "relative", height: 360, overflow: "hidden", background: "#111" }}>
      {children}
      <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", padding: 20, pointerEvents: "none" }}>
        <div style={{ pointerEvents: "auto", maxWidth: 440, padding: 12, borderRadius: 24, textAlign: "center", color: ink, background: veil, boxShadow: `0 0 32px 24px ${veil}` }}>
          <h2 data-otc-solid={solid} style={{ margin: 0, fontFamily: "Georgia, serif", fontSize: "clamp(24px, 4vw, 34px)", fontWeight: 400, lineHeight: 1.3 }}>{title}</h2>
          <p style={{ margin: "10px 0 18px", fontSize: 15 }}>{text}</p>
          <button type="button" style={{ minHeight: 44, padding: "0 20px", border: 0, borderRadius: 8, font: "inherit", fontWeight: 700, cursor: "pointer", color: paper, background: ink }}>{cta}</button>
        </div>
      </div>
    </div>
  );
}
