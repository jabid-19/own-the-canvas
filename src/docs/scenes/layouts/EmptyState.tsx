import type { SceneProps } from "../types";

export function EmptyState({ title, text, cta, children }: SceneProps) {
  return (
    <div style={{ height: 360, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", color: "#1c1917", background: "#fff" }}>
      <div style={{ position: "relative", flex: "none", width: "100%", height: 200, background: "#111" }}>
        {children}
      </div>
      <h2 style={{ margin: "16px 0 0", fontSize: 21, lineHeight: 1.2 }}>{title}</h2>
      <p style={{ margin: "4px 16px 12px", fontSize: 14 }}>{text}</p>
      <button type="button" style={{ minHeight: 44, padding: "0 20px", border: 0, borderRadius: 8, font: "inherit", fontWeight: 700, cursor: "pointer", color: "#fff", background: "#1c1917" }}>{cta}</button>
    </div>
  );
}
