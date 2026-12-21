import type { SceneProps } from "../types";

export function OrderPlaced({ onAction, children }: SceneProps) {
  return (
    <div style={{ position: "relative", height: 360, overflow: "hidden", background: "#1d2b4a" }}>
      {children}
      <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", padding: 20 }}>
        <div style={{ width: "min(280px, 100%)", padding: "24px 20px 20px", textAlign: "center", borderRadius: 14, color: "#1c1917", background: "#fff" }}>
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <circle cx="24" cy="24" r="24" fill="#2f7a4d" />
            <path d="M14 25l7 7 13-15" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <h2 style={{ margin: "10px 0 4px", fontSize: 22 }}>Order placed</h2>
          <p style={{ margin: "0 0 16px", fontSize: 14, color: "#57534e" }}>Your parcel arrives on Thursday.</p>
          <button
            type="button"
            onClick={onAction}
            style={{ width: "100%", minHeight: 44, border: 0, borderRadius: 8, font: "inherit", fontWeight: 700, color: "#fff", background: "#1d2b4a", cursor: "pointer" }}
          >
            Celebrate again
          </button>
        </div>
      </div>
    </div>
  );
}
