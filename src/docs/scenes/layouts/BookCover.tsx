import type { SceneProps } from "../types";

export function BookCover({ title, text, children }: SceneProps) {
  return (
    <div style={{ height: 360, display: "grid", placeItems: "center", background: "#d8d0c0" }}>
      <div style={{ position: "relative", width: 222, height: 320, overflow: "hidden", borderRadius: "3px 8px 8px 3px", background: "#111", boxShadow: "inset 6px 0 6px -3px rgba(255,255,255,.25), 6px 10px 22px rgba(0,0,0,.4)" }}>
        {children}
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, padding: "18px 16px 28px", color: "#fff", background: "linear-gradient(rgba(0,0,0,.75) 70%, transparent)" }}>
          <h2 style={{ margin: 0, fontFamily: "Georgia, serif", fontSize: 26, lineHeight: 1.1 }}>{title}</h2>
        </div>
        <p style={{ position: "absolute", left: 0, right: 0, bottom: 0, margin: 0, padding: "10px 16px 12px", fontSize: 14, color: "#fff", background: "rgba(0,0,0,.7)" }}>{text}</p>
      </div>
    </div>
  );
}
