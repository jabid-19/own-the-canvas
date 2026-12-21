import type { SceneProps } from "../types";

export function Newsletter({ title, text, cta, ink, paper, veil, children }: SceneProps) {
  return (
    <div style={{ position: "relative", height: 360, overflow: "hidden", background: "#111" }}>
      {children}
      <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", padding: 20, pointerEvents: "none" }}>
        <form style={{ pointerEvents: "auto", width: "min(400px, 92%)", borderRadius: 24, textAlign: "center", color: ink, background: veil, boxShadow: `0 0 32px 24px ${veil}` }}>
          <h2 style={{ margin: 0, fontSize: "clamp(23px, 4vw, 32px)", lineHeight: 1.15 }}>{title}</h2>
          <p style={{ margin: "8px 0 16px", fontSize: 15 }}>{text}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            <input type="email" aria-label="Email" placeholder="you@example.com" autoComplete="email" style={{ flex: "1 1 180px", minWidth: 0, minHeight: 44, padding: "0 14px", border: "1px solid #78716c", borderRadius: 8, font: "inherit", fontSize: 16, color: "#1c1917", background: "#fff" }} />
            <button type="submit" style={{ flex: "1 0 auto", minHeight: 44, padding: "0 20px", border: 0, borderRadius: 8, font: "inherit", fontWeight: 700, cursor: "pointer", color: paper, background: ink }}>{cta}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
