import type { SceneProps } from "../types";

export function SiteFooter({ title, text, children }: SceneProps) {
  return (
    <div style={{ height: 360, display: "flex", flexDirection: "column", background: "#1c1917" }}>
      {/* the effect stands on the footer, so plants grow from its top edge */}
      <div style={{ position: "relative", flex: 1, minHeight: 0, overflow: "hidden" }}>
        {children}
      </div>
      <footer style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "4px 24px", padding: "16px 20px", color: "#fff" }}>
        <div>
          <div style={{ fontFamily: "Georgia, serif", fontSize: 21 }}>{title}</div>
          <p style={{ margin: 0, fontSize: 14 }}>{text}</p>
        </div>
        <nav style={{ display: "flex", gap: 20, fontSize: 15 }}>
          <a href="/about" style={{ padding: "10px 0", color: "#fff" }}>About</a>
          <a href="/visit" style={{ padding: "10px 0", color: "#fff" }}>Visit</a>
          <a href="/contact" style={{ padding: "10px 0", color: "#fff" }}>Contact</a>
        </nav>
      </footer>
    </div>
  );
}
