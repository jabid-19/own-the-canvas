import type { SceneProps } from "../types";

export function LoadingScreen({ title, text, veil, children }: SceneProps) {
  return (
    <div style={{ position: "relative", height: 360, overflow: "hidden", background: "#111" }}>
      {children}
      <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "end center", padding: 36, pointerEvents: "none" }}>
        <div role="status" style={{ width: "min(280px, 88%)", borderRadius: 24, textAlign: "center", color: "#fff", background: veil, boxShadow: `0 0 32px 24px ${veil}` }}>
          <h2 style={{ margin: 0, fontSize: 22, lineHeight: 1.2 }}>{title}</h2>
          <div style={{ height: 6, margin: "16px 0 12px", borderRadius: 3, background: "rgba(255,255,255,.3)" }}>
            <div style={{ width: "64%", height: "100%", borderRadius: 3, background: "#fff" }} />
          </div>
          <p style={{ margin: 0, fontSize: 15 }}>{text}</p>
        </div>
      </div>
    </div>
  );
}
