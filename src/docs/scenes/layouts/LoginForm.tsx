import type { SceneProps } from "../types";

export function LoginForm({ title, cta, children }: SceneProps) {
  return (
    <div style={{ position: "relative", height: 360, overflow: "hidden", background: "#111" }}>
      {children}
      <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", padding: 20, pointerEvents: "none" }}>
        <form style={{ pointerEvents: "auto", width: "min(290px, 100%)", display: "grid", gap: 12, padding: 20, borderRadius: 14, color: "#1c1917", background: "#fff" }}>
          <h2 style={{ margin: 0, fontSize: 22, lineHeight: 1.2 }}>{title}</h2>
          <label style={{ display: "grid", gap: 4, fontSize: 14 }}>
            Email
            <input type="email" autoComplete="email" style={{ minHeight: 44, padding: "0 12px", border: "1px solid #a8a29e", borderRadius: 8, font: "inherit", fontSize: 16 }} />
          </label>
          <label style={{ display: "grid", gap: 4, fontSize: 14 }}>
            Password
            <input type="password" autoComplete="current-password" style={{ minHeight: 44, padding: "0 12px", border: "1px solid #a8a29e", borderRadius: 8, font: "inherit", fontSize: 16 }} />
          </label>
          <button type="submit" style={{ minHeight: 44, padding: "0 20px", border: 0, borderRadius: 8, font: "inherit", fontWeight: 700, cursor: "pointer", color: "#fff", background: "#1c1917" }}>{cta}</button>
        </form>
      </div>
    </div>
  );
}
