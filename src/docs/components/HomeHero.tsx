import React, { lazy, Suspense, useState } from "react";
import { Link } from "react-router-dom";

const INSTALL_CMD = "npm install own-the-canvas";

type Piece = {
  name: string;
  path: string;
  /** What the visitor can do to it. Only for pieces that respond. */
  hint?: string;
  Canvas: React.ComponentType<{ width?: string; height?: string }>;
};

/** The hero opens on a random one of these; "Next" steps through the rest. */
const PIECES: Piece[] = [
  { name: "KoiPond", path: "/components/koi-pond", hint: "Tap the water to feed them.", Canvas: lazy(() => import("../../components/KoiPond").then((m) => ({ default: m.KoiPond }))) },
  { name: "DragonCursor", path: "/components/dragon-cursor", hint: "It follows your cursor.", Canvas: lazy(() => import("../../components/DragonCursor").then((m) => ({ default: m.DragonCursor }))) },
  { name: "Eye", path: "/components/eye", hint: "Click to make it blink.", Canvas: lazy(() => import("../../components/Eye").then((m) => ({ default: m.Eye }))) },
  { name: "Jellyfish", path: "/components/jellyfish", hint: "Tap near one to make it flash.", Canvas: lazy(() => import("../../components/Jellyfish").then((m) => ({ default: m.Jellyfish }))) },
  { name: "TidePool", path: "/components/tide-pool", hint: "Get close and the anemones shut.", Canvas: lazy(() => import("../../components/TidePool").then((m) => ({ default: m.TidePool }))) },
  { name: "InkMountains", path: "/components/ink-mountains", hint: "Your cursor shifts the layers.", Canvas: lazy(() => import("../../components/InkMountains").then((m) => ({ default: m.InkMountains }))) },
  { name: "CloudSea", path: "/components/cloud-sea", hint: "Your cursor parts the clouds.", Canvas: lazy(() => import("../../components/CloudSea").then((m) => ({ default: m.CloudSea }))) },
  { name: "SpiderWeb", path: "/components/spider-web", hint: "Pluck it and the spider comes.", Canvas: lazy(() => import("../../components/SpiderWeb").then((m) => ({ default: m.SpiderWeb }))) },
  { name: "Rain", path: "/components/rain", Canvas: lazy(() => import("../../components/Rain").then((m) => ({ default: m.Rain }))) },
];

const CSS = `
/* A live canvas fills the stage; the words sit on paper laid over its bottom edge. */
.hero {
  position: relative;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  height: clamp(500px, calc(100dvh - 82px), 780px);
  margin-bottom: 64px;
  padding: 0 max(36px, calc((100% - 1048px) / 2));
}
.hero-stage {
  position: absolute;
  inset: 0 0 48px;
  overflow: hidden;
  background: #17110c;
}
/* the topbar's shadow falls on the canvas, and the canvas sits below the page */
.hero-stage::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  box-shadow: inset 0 3px 7px rgba(0,0,0,.38), inset 0 -2px 5px rgba(0,0,0,.3);
}
.hero-canvas { position: absolute; inset: 0; animation: hero-fade 700ms ease-out both; }

/* clip-path would cut off a box-shadow, so the shadow is a filter on this wrapper */
.hero-sheet-wrap {
  position: relative;
  flex: 0 1 500px;
  min-width: 0;
  filter: var(--drop-3);
  animation: hero-lay 700ms var(--ease) both;
}
.hero-sheet {
  padding: 32px 38px 18px;
  background: var(--grain), var(--bg);
  clip-path: var(--cut-a);
}
.hero-title {
  font-family: var(--font-display);
  font-size: clamp(36px, 4.2vw, 48px);
  font-weight: 500;
  font-variation-settings: "opsz" 144;
  letter-spacing: -0.025em;
  line-height: 1.04;
  color: var(--text-1);
  text-wrap: balance;
}
.hero-sub {
  margin-top: 14px;
  font-size: 17px;
  line-height: 1.5;
  color: var(--text-2);
}
.hero-install {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  min-height: 48px;
  margin-top: 22px;
  padding: 0 14px 0 16px;
  font: 500 14px/1.3 var(--mono);
  text-align: left;
  color: var(--text-1);
  background: var(--bg-subtle);
  border: 1px solid var(--border-mid);
  border-radius: var(--r-sm);
  cursor: pointer;
  transition: background 150ms var(--ease);
}
.hero-install:hover { background: var(--border); }
.hero-install:active { transform: translateY(1px); }
.hero-install-state { font: 600 13px/1 var(--font); color: var(--accent-deep); }
.hero-links { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 22px; margin-top: 16px; }
.hero-start {
  display: inline-flex;
  align-items: center;
  min-height: 46px;
  padding: 0 22px;
  font-size: 15px;
  font-weight: 600;
  color: #fff;
  text-decoration: none;
  background: var(--accent);
  border-radius: var(--r-sm);
  box-shadow: var(--lift-ink);
  transition: background 150ms var(--ease);
}
.hero-start:hover { background: var(--accent-hover); }
.hero-start:active { transform: translateY(1px); }
.hero-browse {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-size: 15px;
  font-weight: 600;
  color: var(--text-1);
  text-underline-offset: 4px;
  text-decoration-color: var(--border-mid);
}
.hero-browse:hover { text-decoration-color: currentColor; }

.hero-news {
  display: block;
  margin-top: 18px;
  padding: 13px 0 11px;
  border-top: 1px solid var(--border);
  font-size: 15px;
  line-height: 1.4;
  color: var(--text-2);
  text-underline-offset: 4px;
  text-decoration-color: var(--border-mid);
}
.hero-news strong { font-weight: 600; color: var(--accent-deep); }
.hero-news:hover { color: var(--text-1); text-decoration-color: currentColor; }

/* the label for whatever is on stage */
.hero-label {
  position: relative;
  flex: 0 0 auto;
  display: flex;
  align-items: stretch;
  margin-bottom: 26px;
  background: var(--bg);
  border-radius: 2px;
  box-shadow: var(--lift-2);
  animation: hero-lay 700ms var(--ease) 120ms both;
}
.hero-label-text { padding: 11px 16px 12px; width: 250px; }
.hero-label-name {
  font: 600 14px/1.5 var(--mono);
  color: var(--text-1);
  text-underline-offset: 4px;
  text-decoration-color: var(--border-mid);
}
.hero-label-name:hover { text-decoration-color: currentColor; }
.hero-label-hint { display: block; font-size: 13.5px; line-height: 1.4; color: var(--text-2); }
.hero-next {
  min-width: 68px;
  padding: 0 16px;
  font: 600 14px/1 var(--font);
  color: var(--text-1);
  background: none;
  border: 0;
  border-left: 1px solid var(--border);
  border-radius: 0 2px 2px 0;
  cursor: pointer;
  transition: background 150ms var(--ease);
}
.hero-next:hover { background: var(--bg-subtle); }
.hero-next:active { background: var(--border); }

@keyframes hero-fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes hero-lay { from { opacity: 0; translate: 0 14px; } to { opacity: 1; translate: 0 0; } }

/* Too narrow for paper beside the art: canvas, then its label, then the sheet */
@media (max-width: 1080px) {
  .hero { flex-direction: column; align-items: stretch; justify-content: flex-start; gap: 0; height: auto; margin-bottom: 48px; }
  .hero-stage { position: relative; inset: auto; flex: none; height: clamp(240px, 36svh, 440px); margin: 0 -36px; }
  .hero-label { order: 1; align-self: flex-end; margin: -34px 0 0; }
  .hero-sheet-wrap { order: 2; flex: none; margin-top: 20px; }
  .hero-title { font-size: clamp(34px, 6vw, 50px); }
}
@media (max-width: 768px) {
  .hero { padding: 0 16px; }
  .hero-stage { margin: 0 -16px; }
  .hero-label { align-self: stretch; }
  .hero-label-text { flex: 1; width: auto; min-width: 0; }
  .hero-sheet { padding: 26px 20px 14px; }
  .hero-sub { font-size: 16px; }
  .hero-install { font-size: 13px; }
}
@media (prefers-reduced-motion: reduce) {
  .hero-canvas, .hero-sheet-wrap, .hero-label { animation: none; }
}
`;

export function HomeHero() {
  const [i, setI] = useState(() => Math.floor(Math.random() * PIECES.length));
  const [copied, setCopied] = useState(false);
  const { name, path, hint, Canvas } = PIECES[i];

  async function copy() {
    try {
      await navigator.clipboard.writeText(INSTALL_CMD);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard blocked: the command stays on screen to select by hand
    }
  }

  return (
    <section className="hero" aria-labelledby="hero-title">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="hero-stage">
        <Suspense fallback={null}>
          <div className="hero-canvas" key={name}>
            <Canvas width="100%" height="100%" />
          </div>
        </Suspense>
      </div>

      <div className="hero-sheet-wrap">
        <div className="hero-sheet">
          <h1 className="hero-title" id="hero-title">Animated canvas components for React</h1>
          <p className="hero-sub">
            Koi ponds, rain, spiderwebs and dozens more. Import one, set its props, and it runs.
          </p>
          <button type="button" className="hero-install" onClick={copy}>
            <span>{INSTALL_CMD}</span>
            <span className="hero-install-state" aria-live="polite">{copied ? "Copied" : "Copy"}</span>
          </button>
          <div className="hero-links">
            <Link to="/overview" className="hero-start">Get started</Link>
            <Link to="#components-heading" className="hero-browse">Browse all components</Link>
          </div>
          <Link to="/overview#ai" className="hero-news">
            <strong>New:</strong> your AI can now pick components by mood
          </Link>
        </div>
      </div>

      <div className="hero-label">
        <div className="hero-label-text" aria-live="polite">
          <Link to={path} className="hero-label-name">{`<${name} />`}</Link>
          <span className="hero-label-hint">{hint ?? "Colour, wind and speed are props."}</span>
        </div>
        <button type="button" className="hero-next" aria-label="Show the next component" onClick={() => setI((i + 1) % PIECES.length)}>
          Next
        </button>
      </div>
    </section>
  );
}
