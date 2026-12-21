import type { SceneProps } from "../types";

export function Lesson({ title, text, cta, children }: SceneProps) {
  return (
    <div style={{ position: "relative", height: 360, overflow: "hidden", background: "#111" }}>
      {children}
      <div style={{ position: "absolute", left: 12, right: 12, bottom: 12, display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px 20px", padding: "12px 16px", borderRadius: 12, color: "#1c1917", background: "#fff" }}>
        <div style={{ flex: "1 1 220px" }}>
          <h2 style={{ margin: 0, fontSize: 18, lineHeight: 1.25 }}>{title}</h2>
          <p style={{ margin: "2px 0 0", fontSize: 14, lineHeight: 1.4 }}>{text}</p>
        </div>
        <button type="button" style={{ minHeight: 44, padding: "0 20px", border: 0, borderRadius: 8, font: "inherit", fontWeight: 700, cursor: "pointer", color: "#fff", background: "#1d4f91" }}>{cta}</button>
      </div>
    </div>
  );
}
