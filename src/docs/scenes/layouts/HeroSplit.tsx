import type { SceneProps } from "../types";

export function HeroSplit({ title, text, cta, children }: SceneProps) {
  return (
    <div style={{ height: 360, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gridAutoRows: "minmax(0, 1fr)", background: "#faf7f0" }}>
      {/* the effect gets its own half, so the text never covers its subject */}
      <div style={{ position: "relative", minHeight: 0, background: "#111" }}>
        {children}
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", justifyContent: "center", gap: 10, padding: "8px clamp(18px, 3vw, 36px)", color: "#1c1917" }}>
        <h2 style={{ margin: 0, fontSize: "clamp(23px, 3.6vw, 40px)", lineHeight: 1.1 }}>{title}</h2>
        <p style={{ margin: 0, fontSize: 15, lineHeight: 1.4 }}>{text}</p>
        <button type="button" style={{ minHeight: 44, padding: "0 20px", border: 0, borderRadius: 8, font: "inherit", fontWeight: 700, cursor: "pointer", color: "#fff", background: "#1c1917" }}>{cta}</button>
      </div>
    </div>
  );
}
