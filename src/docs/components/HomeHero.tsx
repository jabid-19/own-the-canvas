import React, { lazy, useState } from "react";
import { Link } from "react-router-dom";
import { InView } from "./InView";

const INSTALL_CMD = "npm install own-the-canvas";

type LayerProps = { width?: string; height?: string } & Record<string, unknown>;
type Layer = React.LazyExoticComponent<React.ComponentType<LayerProps>>;

type Piece = {
  name: string;
  path: string;
  /** What the visitor can do to it. */
  hint: string;
  Canvas: Layer;
  props?: Record<string, unknown>;
  /** A second component behind this one. */
  behind?: { name: string; path: string; Canvas: Layer; props?: Record<string, unknown> };
  /** Blend a black-backed canvas over `behind`, for effects that can't draw on transparent. */
  screen?: boolean;
};

const load = (p: () => Promise<unknown>, name: string): Layer =>
  lazy(() => p().then((m) => ({ default: (m as Record<string, React.ComponentType<LayerProps>>)[name] })));

const SunbeamDust = load(() => import("../../components/SunbeamDust"), "SunbeamDust");
const AuroraBorealis = load(() => import("../../components/AuroraBorealis"), "AuroraBorealis");
const MoonlitSea = load(() => import("../../components/MoonlitSea"), "MoonlitSea");
const GrassField = load(() => import("../../components/GrassField"), "GrassField");

/** These use the headline sheet as a surface. The hero opens on a random one of them. */
const RESIDENTS: Piece[] = [
  {
    name: "Cat", path: "/components/cat", hint: "Asleep on the paper. Pet it slowly.",
    Canvas: load(() => import("../../components/Cat"), "Cat"),
    props: { collide: true, backgroundColor: "transparent", size: 0.75 },
    behind: { name: "SunbeamDust", path: "/components/sunbeam-dust", Canvas: SunbeamDust, props: { preset: "golden-hour" } },
  },
  {
    name: "SnowDrift", path: "/components/snow-drift", hint: "It piles up on the paper. Brush it off.",
    Canvas: load(() => import("../../components/SnowDrift"), "SnowDrift"),
    props: { collide: true, backgroundColor: "#000000", count: 520, flakeSize: 2.8, fallSpeed: 1.4, maxDepth: 34 }, screen: true,
    behind: { name: "AuroraBorealis", path: "/components/aurora-borealis", Canvas: AuroraBorealis },
  },
  {
    name: "Owl", path: "/components/owl", hint: "It watches your cursor.",
    Canvas: load(() => import("../../components/Owl"), "Owl"),
    props: { collide: true, backgroundColor: "transparent", size: 0.75 },
    behind: { name: "MoonlitSea", path: "/components/moonlit-sea", Canvas: MoonlitSea, props: { horizon: 0.6, moonX: 0.74 } },
  },
  {
    name: "OrigamiCranes", path: "/components/origami-cranes", hint: "Wait, and one lands on the paper.",
    Canvas: load(() => import("../../components/OrigamiCranes"), "OrigamiCranes"),
    props: { collide: true, count: 11, size: 2.8, backgroundColor: "#1f3b39", colors: ["#fdfaf3", "#d58468", "#dfae55", "#9db59c", "#e6bfae"] },
  },
];

const PIECES: Piece[] = [
  ...RESIDENTS,
  {
    name: "ButterflySwarm", path: "/components/butterfly-swarm", hint: "Hover slowly to draw them in.",
    Canvas: load(() => import("../../components/ButterflySwarm"), "ButterflySwarm"),
    props: { backgroundColor: "transparent", butterflyCount: 14 },
    behind: { name: "GrassField", path: "/components/grass-field", Canvas: GrassField },
  },
  { name: "KoiPond", path: "/components/koi-pond", hint: "Tap the water to feed them.", Canvas: load(() => import("../../components/KoiPond"), "KoiPond") },
  { name: "DragonCursor", path: "/components/dragon-cursor", hint: "It follows your cursor.", Canvas: load(() => import("../../components/DragonCursor"), "DragonCursor") },
  { name: "SpiderWeb", path: "/components/spider-web", hint: "Pluck it and the spider comes.", Canvas: load(() => import("../../components/SpiderWeb"), "SpiderWeb") },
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
.hero-layer { position: absolute; inset: 0; }
.hero-layer--screen { mix-blend-mode: screen; }

/* clip-path would cut off a box-shadow, so the shadow is a filter on this wrapper */
.hero-sheet-wrap {
  position: relative;
  flex: 0 1 500px;
  min-width: 0;
  filter: var(--drop-3);
  animation: hero-lay 700ms var(--ease) both;
}
.hero-sheet {
  padding: 34px 38px 34px;
  background: var(--grain), var(--bg);
  clip-path: var(--cut-a);
}
.hero-title {
  font-family: var(--font-display);
  font-size: clamp(40px, 4.8vw, 58px);
  font-weight: 500;
  font-variation-settings: "opsz" 144;
  letter-spacing: -0.025em;
  line-height: 1.02;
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
.hero-label-text { padding: 11px 16px 12px; width: 300px; }
.hero-label-name {
  font: 600 14px/1.5 var(--mono);
  color: var(--text-1);
  text-underline-offset: 4px;
  text-decoration-color: var(--border-mid);
}
.hero-label-plus { font: 500 14px/1.5 var(--mono); color: var(--text-3); }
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
  .hero-sheet { padding: 26px 20px 26px; }
  .hero-sub { font-size: 16px; }
  .hero-install { font-size: 13px; }
}
@media (prefers-reduced-motion: reduce) {
  .hero-canvas, .hero-sheet-wrap, .hero-label { animation: none; }
}
`;

export function HomeHero() {
  const [i, setI] = useState(() => Math.floor(Math.random() * RESIDENTS.length));
  const [copied, setCopied] = useState(false);
  const { name, path, hint, Canvas, props, behind, screen } = PIECES[i];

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
        <InView className="hero-layer">
          <div className="hero-canvas" key={name}>
            {behind && <div className="hero-layer"><behind.Canvas width="100%" height="100%" {...behind.props} /></div>}
            <div className={`hero-layer${screen ? " hero-layer--screen" : ""}`}><Canvas width="100%" height="100%" {...props} /></div>
          </div>
        </InView>
      </div>

      {/* "live": the entrance slides these surfaces, so effects must re-read their position */}
      <div className="hero-sheet-wrap" data-otc-solid="live">
        <div className="hero-sheet">
          <h1 className="hero-title" id="hero-title">Living canvas art for React</h1>
          <p className="hero-sub">
            60+ artworks painted live in code. A cat naps on your card, snow settles on your headline.
          </p>
          <button type="button" className="hero-install" onClick={copy}>
            <span>{INSTALL_CMD}</span>
            <span className="hero-install-state" aria-live="polite">{copied ? "Copied" : "Copy"}</span>
          </button>
          <div className="hero-links">
            <Link to="/overview" className="hero-start">Get started</Link>
            <Link to="#components-heading" className="hero-browse">See the collection</Link>
          </div>
        </div>
      </div>

      <div className="hero-label" data-otc-solid="live">
        <div className="hero-label-text" aria-live="polite">
          <Link to={path} className="hero-label-name">{name}</Link>
          {behind && <><span className="hero-label-plus"> + </span><Link to={behind.path} className="hero-label-name">{behind.name}</Link></>}
          <span className="hero-label-hint">{hint}</span>
        </div>
        <button type="button" className="hero-next" aria-label="Show the next component" onClick={() => setI((i + 1) % PIECES.length)}>
          Next
        </button>
      </div>
    </section>
  );
}
