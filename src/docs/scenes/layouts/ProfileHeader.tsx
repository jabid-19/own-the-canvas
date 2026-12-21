import type { SceneProps } from "../types";

export function ProfileHeader({ title, text, cta, solid, children }: SceneProps) {
  return (
    <div style={{ position: "relative", height: 360, overflow: "hidden", background: "#111" }}>
      {children}
      <div data-otc-solid={solid} style={{ position: "absolute", left: 16, right: 16, bottom: 16, display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 16px", padding: "16px 18px", borderRadius: 12, color: "#1c1917", background: "#fff" }}>
        <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true" style={{ flex: "none" }}>
          <circle cx="28" cy="28" r="28" fill="#27406b" />
          <circle cx="28" cy="22" r="10" fill="#fff" />
          <path d="M9 48a19 16 0 0 1 38 0A28 28 0 0 1 9 48z" fill="#fff" />
        </svg>
        <div style={{ flex: "1 1 130px" }}>
          <h2 style={{ margin: 0, fontSize: 21, lineHeight: 1.2 }}>{title}</h2>
          <p style={{ margin: "2px 0 0", fontSize: 14 }}>{text}</p>
        </div>
        <button type="button" style={{ minHeight: 44, padding: "0 20px", border: 0, borderRadius: 8, font: "inherit", fontWeight: 700, cursor: "pointer", color: "#fff", background: "#27406b" }}>{cta}</button>
      </div>
    </div>
  );
}
