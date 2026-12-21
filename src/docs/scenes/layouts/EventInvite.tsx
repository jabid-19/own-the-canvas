import type { SceneProps } from "../types";

export function EventInvite({ solid, children }: SceneProps) {
  return (
    <div style={{ position: "relative", height: 360, overflow: "hidden", background: "#06100a" }}>
      {children}
      <div
        data-otc-solid={solid}
        style={{ position: "absolute", left: "50%", top: "56%", transform: "translate(-50%, -50%)", width: "min(400px, 88%)", display: "flex", alignItems: "stretch", borderRadius: 6, color: "#23301f", background: "#f3efdd" }}
      >
        <div style={{ display: "grid", placeContent: "center", padding: "0 18px", textAlign: "center", borderRight: "2px dashed #a9ab8d" }}>
          <div style={{ fontSize: 14, fontWeight: 700 }}>Aug</div>
          <div style={{ fontSize: 40, fontWeight: 700, lineHeight: 1 }}>14</div>
        </div>
        <div style={{ flex: 1, padding: "18px 18px 16px" }}>
          <h2 style={{ margin: 0, fontSize: 22, lineHeight: 1.2 }}>Midnight picnic</h2>
          <p style={{ margin: "4px 0 14px", fontSize: 14 }}>Meet by the old boathouse at 9 pm. Bring a blanket.</p>
          <button
            type="button"
            style={{ minHeight: 44, padding: "0 20px", border: 0, borderRadius: 6, font: "inherit", fontWeight: 700, color: "#fff", background: "#2f5130", cursor: "pointer" }}
          >
            Join us
          </button>
        </div>
      </div>
    </div>
  );
}
