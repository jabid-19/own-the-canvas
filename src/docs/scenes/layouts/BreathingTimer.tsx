import type { SceneProps } from "../types";

export function BreathingTimer({ children }: SceneProps) {
  return (
    <div style={{ position: "relative", height: 360, overflow: "hidden", background: "#0a1a14" }}>
      {children}
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20, color: "#fff" }}>
        <div style={{ width: 190, height: 190, display: "grid", placeContent: "center", textAlign: "center", borderRadius: "50%", border: "2px solid rgba(255,255,255,.7)", background: "rgba(0,0,0,.6)" }}>
          <div style={{ fontSize: 15 }}>Breathe in</div>
          <div style={{ fontSize: 48, fontWeight: 300, lineHeight: 1.1, fontVariantNumeric: "tabular-nums" }}>4:00</div>
          <div style={{ fontSize: 15 }}>Evening calm</div>
        </div>
        <button
          type="button"
          style={{ minHeight: 44, padding: "0 28px", border: 0, borderRadius: 22, font: "inherit", fontWeight: 700, color: "#0a1a14", background: "#fff", cursor: "pointer" }}
        >
          Begin session
        </button>
      </div>
    </div>
  );
}
