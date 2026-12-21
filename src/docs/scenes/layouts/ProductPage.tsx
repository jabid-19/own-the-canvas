import type { SceneProps } from "../types";

export function ProductPage({ title, text, cta, solid, children }: SceneProps) {
  return (
    <div style={{ position: "relative", height: 360, overflow: "hidden", background: "#111" }}>
      {children}
      <div data-otc-solid={solid} style={{ position: "absolute", right: 20, top: 20, width: 210, padding: 18, borderRadius: 14, color: "#1c1917", background: "#fff" }}>
        <h2 style={{ margin: 0, fontSize: 22, lineHeight: 1.2 }}>{title}</h2>
        <p style={{ margin: "6px 0 16px", fontSize: 15, lineHeight: 1.45 }}>{text}</p>
        <button type="button" style={{ width: "100%", minHeight: 44, padding: "0 20px", border: 0, borderRadius: 8, font: "inherit", fontWeight: 700, cursor: "pointer", color: "#fff", background: "#1c1917" }}>{cta}</button>
      </div>
    </div>
  );
}
