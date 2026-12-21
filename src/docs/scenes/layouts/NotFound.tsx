import type { SceneProps } from "../types";

export function NotFound({ children }: SceneProps) {
  return (
    <div style={{ position: "relative", height: 360, overflow: "hidden", background: "#111" }}>
      {children}
      <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", padding: 20 }}>
        <div style={{ padding: "24px 32px 28px", textAlign: "center", fontFamily: "ui-monospace, Menlo, monospace", color: "#fff", background: "rgba(0,0,0,.85)", border: "1px solid rgba(255,255,255,.35)" }}>
          <h2 style={{ margin: 0, fontSize: 72, lineHeight: 1 }}>404</h2>
          <p style={{ margin: "10px 0 20px", fontSize: 15 }}>This page does not exist.</p>
          <a
            href="/"
            style={{ display: "inline-flex", alignItems: "center", minHeight: 44, padding: "0 20px", fontWeight: 700, color: "#111", background: "#fff", textDecoration: "none" }}
          >
            Back to home
          </a>
        </div>
      </div>
    </div>
  );
}
