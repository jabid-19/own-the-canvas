import type { SceneProps } from "../types";

export function Stats({ title, text, children }: SceneProps) {
  return (
    <div style={{ position: "relative", height: 360, overflow: "hidden", background: "#111" }}>
      {children}
      <div style={{ position: "absolute", left: 16, right: 16, bottom: 16, padding: "16px 18px", borderRadius: 14, color: "#fff", background: "rgba(0,0,0,.78)" }}>
        <h2 style={{ margin: 0, fontSize: 20, lineHeight: 1.2 }}>{title}</h2>
        <p style={{ margin: "2px 0 12px", fontSize: 14 }}>{text}</p>
        <dl style={{ display: "flex", flexWrap: "wrap", gap: "8px 32px", margin: 0 }}>
          <div>
            <dt style={{ fontSize: 13 }}>Active routes</dt>
            <dd style={{ margin: 0, fontSize: 24, fontWeight: 700 }}>248</dd>
          </div>
          <div>
            <dt style={{ fontSize: 13 }}>Median delay</dt>
            <dd style={{ margin: 0, fontSize: 24, fontWeight: 700 }}>42 ms</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
