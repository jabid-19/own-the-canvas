import type { SceneProps } from "../types";

export function ArticleHeader({ title, text, veil, children }: SceneProps) {
  return (
    <div style={{ position: "relative", height: 360, overflow: "hidden", background: "#111" }}>
      {children}
      <header style={{ position: "absolute", left: 36, right: 36, bottom: 36, maxWidth: 460, borderRadius: 24, color: "#fff", background: veil, boxShadow: `0 0 32px 24px ${veil}` }}>
        <h1 style={{ margin: 0, fontFamily: "Georgia, serif", fontSize: "clamp(27px, 5vw, 42px)", lineHeight: 1.1 }}>{title}</h1>
        <p style={{ margin: "12px 0 0", fontSize: 15 }}>{text}</p>
      </header>
    </div>
  );
}
