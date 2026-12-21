import type { SceneProps } from "../types";

export function MusicPlayer({ title, text, children }: SceneProps) {
  return (
    <div style={{ position: "relative", height: 360, overflow: "hidden", background: "#111" }}>
      {children}
      <div style={{ position: "absolute", left: 16, right: 16, bottom: 16, display: "flex", alignItems: "center", gap: 16, padding: "12px 16px", borderRadius: 14, color: "#fff", background: "rgba(0,0,0,.78)" }}>
        <button type="button" aria-label="Pause" style={{ flex: "none", width: 48, height: 48, display: "grid", placeItems: "center", border: 0, borderRadius: "50%", color: "#111", background: "#fff", cursor: "pointer" }}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
            <path d="M3 2h4v14H3zM11 2h4v14h-4z" />
          </svg>
        </button>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h3 style={{ margin: 0, fontSize: 17, lineHeight: 1.3 }}>{title}</h3>
          <p style={{ margin: "0 0 8px", fontSize: 14 }}>{text}</p>
          <div style={{ height: 4, borderRadius: 2, background: "rgba(255,255,255,.3)" }}>
            <div style={{ width: "38%", height: "100%", borderRadius: 2, background: "#fff" }} />
          </div>
        </div>
      </div>
    </div>
  );
}
