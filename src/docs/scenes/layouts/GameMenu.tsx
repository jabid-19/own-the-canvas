import type { SceneProps } from "../types";

export function GameMenu({ children }: SceneProps) {
  const item = { minHeight: 44, padding: "0 16px", border: 0, borderLeft: "3px solid #ffd24a", font: "inherit", fontWeight: 700, textAlign: "left", color: "#fff", background: "rgba(0,0,0,.6)", cursor: "pointer" } as const;

  return (
    <div style={{ position: "relative", height: 360, overflow: "hidden", background: "#07130f" }}>
      {children}
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", gap: 10, width: 230, padding: "0 0 0 28px" }}>
        <h2 style={{ margin: "0 0 10px", fontFamily: "Georgia, serif", fontSize: 38, lineHeight: 1, color: "#ffd24a", textShadow: "0 2px 10px #000" }}>Emberfall</h2>
        <button type="button" style={item}>Continue</button>
        <button type="button" style={item}>New quest</button>
        <button type="button" style={item}>Settings</button>
      </div>
    </div>
  );
}
