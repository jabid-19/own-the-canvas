import type { SceneProps } from "../types";

export function Weather({ title, text, cta, veil, children }: SceneProps) {
  return (
    <div style={{ position: "relative", height: 360, overflow: "hidden", background: "#111" }}>
      {children}
      <div style={{ position: "absolute", left: 36, bottom: 36, borderRadius: 24, color: "#fff", background: veil, boxShadow: `0 0 32px 24px ${veil}` }}>
        <div style={{ fontSize: 76, fontWeight: 300, lineHeight: 1 }}>{title}</div>
        <p style={{ margin: "6px 0 14px", fontSize: 18 }}>{text}</p>
        <button type="button" style={{ minHeight: 44, padding: "0 18px", border: "1px solid #fff", borderRadius: 22, font: "inherit", fontWeight: 700, color: "#fff", background: "transparent", cursor: "pointer" }}>{cta}</button>
      </div>
    </div>
  );
}
