import type { SceneProps } from "../types";

export function ExhibitLabel({ title, text, cta, solid, children }: SceneProps) {
  return (
    <div style={{ position: "relative", height: 360, overflow: "hidden", background: "#111" }}>
      {children}
      <div data-otc-solid={solid} style={{ position: "absolute", left: 20, bottom: 20, width: "min(270px, 80%)", padding: "16px 18px", color: "#1c1917", background: "#faf7ef" }}>
        <h2 style={{ margin: 0, fontFamily: "Georgia, serif", fontSize: 21, lineHeight: 1.2 }}>{title}</h2>
        <p style={{ margin: "6px 0 12px", fontSize: 14, lineHeight: 1.45 }}>{text}</p>
        <button type="button" style={{ minHeight: 44, padding: "0 16px", border: "1px solid #1c1917", borderRadius: 0, font: "inherit", fontSize: 14, fontWeight: 700, color: "#1c1917", background: "transparent", cursor: "pointer" }}>{cta}</button>
      </div>
    </div>
  );
}
