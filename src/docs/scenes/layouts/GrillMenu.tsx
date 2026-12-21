import type { SceneProps } from "../types";

export function GrillMenu({ title, children }: SceneProps) {
  return (
    <div style={{ position: "relative", height: 360, overflow: "hidden", background: "#111" }}>
      {children}
      <div style={{ position: "absolute", left: "50%", top: 24, transform: "translateX(-50%)", width: "min(310px, 88%)", padding: "16px 20px 10px", color: "#fff", background: "rgba(0,0,0,.78)" }}>
        <h2 style={{ margin: "0 0 10px", fontFamily: "Georgia, serif", fontSize: 26, lineHeight: 1.1 }}>{title}</h2>
        <dl style={{ margin: 0 }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 24, padding: "9px 0", borderTop: "1px solid rgba(255,255,255,.35)", fontSize: 16 }}>
            <dt>Ribs, slow smoked</dt>
            <dd style={{ margin: 0 }}>$24</dd>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 24, padding: "9px 0", borderTop: "1px solid rgba(255,255,255,.35)", fontSize: 16 }}>
            <dt>Charred corn</dt>
            <dd style={{ margin: 0 }}>$9</dd>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 24, padding: "9px 0", borderTop: "1px solid rgba(255,255,255,.35)", fontSize: 16 }}>
            <dt>Burnt peach</dt>
            <dd style={{ margin: 0 }}>$8</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
