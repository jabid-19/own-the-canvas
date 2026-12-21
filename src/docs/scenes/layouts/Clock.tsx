import type { SceneProps } from "../types";

export function Clock({ title, text, ink, veil, children }: SceneProps) {
  return (
    <div style={{ position: "relative", height: 360, overflow: "hidden", background: "#111" }}>
      {children}
      <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", padding: 20, pointerEvents: "none" }}>
        <div style={{ pointerEvents: "auto", padding: "0 12px", borderRadius: 24, textAlign: "center", color: ink, background: veil, boxShadow: `0 0 32px 24px ${veil}` }}>
          <div style={{ fontSize: "clamp(68px, 12vw, 104px)", fontWeight: 200, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>{title}</div>
          <p style={{ margin: "8px 0 0", fontSize: 18 }}>{text}</p>
        </div>
      </div>
    </div>
  );
}
