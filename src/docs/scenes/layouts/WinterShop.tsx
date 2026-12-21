import type { SceneProps } from "../types";

export function WinterShop({ solid, children }: SceneProps) {
  return (
    <div style={{ position: "relative", height: 360, overflow: "hidden", background: "#0b1220" }}>
      {children}
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 56, padding: "28px 12px", color: "#fff" }}>
        <h2 style={{ margin: 0, fontSize: 28, lineHeight: 1.1, textShadow: "0 1px 8px rgba(0,0,0,.8)" }}>Winter sale</h2>
        {/* each product is a surface, so snow settles on all three */}
        <div style={{ display: "flex", justifyContent: "center", gap: "clamp(10px, 3vw, 28px)", width: "100%" }}>
          <div data-otc-solid={solid} style={{ flex: "0 1 150px", padding: "18px 12px", textAlign: "center", borderRadius: 4, color: "#1c1917", background: "#e8b04a" }}>
            <h3 style={{ margin: 0, fontSize: 16 }}>Beanie</h3>
            <p style={{ margin: "34px 0 0", fontSize: 20, fontWeight: 700 }}>$18</p>
          </div>
          <div data-otc-solid={solid} style={{ flex: "0 1 150px", padding: "18px 12px", textAlign: "center", borderRadius: 4, color: "#fff", background: "#b03a2e" }}>
            <h3 style={{ margin: 0, fontSize: 16 }}>Mittens</h3>
            <p style={{ margin: "34px 0 0", fontSize: 20, fontWeight: 700 }}>$14</p>
          </div>
          <div data-otc-solid={solid} style={{ flex: "0 1 150px", padding: "18px 12px", textAlign: "center", borderRadius: 4, color: "#fff", background: "#2f6f73" }}>
            <h3 style={{ margin: 0, fontSize: 16 }}>Scarf</h3>
            <p style={{ margin: "34px 0 0", fontSize: 20, fontWeight: 700 }}>$22</p>
          </div>
        </div>
      </div>
    </div>
  );
}
