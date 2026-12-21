import type { SceneProps } from "../types";

export function Card({ title, text, cta, onAction, children }: SceneProps) {
  return (
    <div style={{ height: 360, display: "grid", placeItems: "center", background: "#e9e5dc" }}>
      <div style={{ width: "min(280px, 86%)", overflow: "hidden", borderRadius: 14, color: "#1c1917", background: "#fff", boxShadow: "0 12px 30px rgba(0,0,0,.18)" }}>
        <div style={{ position: "relative", height: 170, background: "#111" }}>
          {children}
        </div>
        <div style={{ padding: "14px 16px 16px" }}>
          <h3 style={{ margin: 0, fontSize: 18 }}>{title}</h3>
          <p style={{ margin: "2px 0 12px", fontSize: 14, color: "#57534e" }}>{text}</p>
          <button
            type="button"
            onClick={onAction}
            style={{ width: "100%", minHeight: 44, border: 0, borderRadius: 8, font: "inherit", fontWeight: 700, color: "#fff", background: "#1c1917", cursor: "pointer" }}
          >
            {cta}
          </button>
        </div>
      </div>
    </div>
  );
}
