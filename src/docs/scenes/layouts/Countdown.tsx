import type { SceneProps } from "../types";

export function Countdown({ title, cta, veil, children }: SceneProps) {
  return (
    <div style={{ position: "relative", height: 360, overflow: "hidden", background: "#111" }}>
      {children}
      <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", padding: 20, pointerEvents: "none" }}>
        <div style={{ pointerEvents: "auto", display: "grid", justifyItems: "center", gap: 18, borderRadius: 24, textAlign: "center", color: "#fff", background: veil, boxShadow: `0 0 32px 24px ${veil}` }}>
          <h2 style={{ margin: 0, fontSize: "clamp(22px, 4vw, 32px)", lineHeight: 1.15 }}>{title}</h2>
          <div style={{ display: "flex", gap: 8 }}>
            <div style={{ minWidth: 72, padding: "10px 8px", borderRadius: 8, background: "rgba(0,0,0,.7)", border: "1px solid rgba(255,255,255,.3)" }}>
              <div style={{ fontSize: 32, fontWeight: 700, lineHeight: 1.1, fontVariantNumeric: "tabular-nums" }}>12</div>
              <div style={{ fontSize: 13 }}>days</div>
            </div>
            <div style={{ minWidth: 72, padding: "10px 8px", borderRadius: 8, background: "rgba(0,0,0,.7)", border: "1px solid rgba(255,255,255,.3)" }}>
              <div style={{ fontSize: 32, fontWeight: 700, lineHeight: 1.1, fontVariantNumeric: "tabular-nums" }}>08</div>
              <div style={{ fontSize: 13 }}>hours</div>
            </div>
            <div style={{ minWidth: 72, padding: "10px 8px", borderRadius: 8, background: "rgba(0,0,0,.7)", border: "1px solid rgba(255,255,255,.3)" }}>
              <div style={{ fontSize: 32, fontWeight: 700, lineHeight: 1.1, fontVariantNumeric: "tabular-nums" }}>45</div>
              <div style={{ fontSize: 13 }}>minutes</div>
            </div>
          </div>
          <button type="button" style={{ minHeight: 44, padding: "0 20px", border: 0, borderRadius: 8, font: "inherit", fontWeight: 700, cursor: "pointer", color: "#111", background: "#fff" }}>{cta}</button>
        </div>
      </div>
    </div>
  );
}
