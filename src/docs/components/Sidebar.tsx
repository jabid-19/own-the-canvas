import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useMatch } from "react-router-dom";
import { searchComponents } from "../search";

const COMPONENT_LINKS = [
  { name: "DragonCursor", path: "/components/dragon-cursor" },
  { name: "KoiPond", path: "/components/koi-pond" },
  { name: "ButterflySwarm", path: "/components/butterfly-swarm" },
  { name: "IvyGrowth", path: "/components/ivy-growth" },
  { name: "Fireflies", path: "/components/fireflies" },
  { name: "Dandelion", path: "/components/dandelion" },
  { name: "GrassField", path: "/components/grass-field" },
  { name: "Moths", path: "/components/moths" },
  { name: "Eye", path: "/components/eye" },
  { name: "Owl", path: "/components/owl" },
  { name: "Octopus", path: "/components/octopus" },
  { name: "Hummingbird", path: "/components/hummingbird" },
  { name: "Candle", path: "/components/candle" },
  { name: "Cat", path: "/components/cat" },
  { name: "Jellyfish", path: "/components/jellyfish" },
  { name: "Snail", path: "/components/snail" },
  { name: "Sunflowers", path: "/components/sunflowers" },
  { name: "Komorebi", path: "/components/komorebi" },
  { name: "TidePool", path: "/components/tide-pool" },
  { name: "SunbeamDust", path: "/components/sunbeam-dust" },
  { name: "PaperLanterns", path: "/components/paper-lanterns" },
  { name: "KelpForest", path: "/components/kelp-forest" },
  { name: "SnowDrift", path: "/components/snow-drift" },
  { name: "OrigamiCranes", path: "/components/origami-cranes" },
  { name: "SeasonsTree", path: "/components/seasons-tree" },
  { name: "InkMountains", path: "/components/ink-mountains" },
  { name: "WindowRain", path: "/components/window-rain" },
  { name: "IncenseSmoke", path: "/components/incense-smoke" },
  { name: "MoonlitSea", path: "/components/moonlit-sea" },
  { name: "CloudSea", path: "/components/cloud-sea" },
  { name: "Ferrofluid", path: "/components/ferrofluid" },
  { name: "MatrixRain", path: "/components/matrix-rain" },
  { name: "FluidSimulation", path: "/components/fluid-simulation" },
  { name: "FlowField", path: "/components/flow-field" },
  { name: "Boids", path: "/components/boids" },
  { name: "SpiderWeb", path: "/components/spider-web" },
  { name: "Confetti", path: "/components/confetti" },
  { name: "Mandala", path: "/components/mandala" },
  { name: "Starfield", path: "/components/starfield" },
  { name: "NoiseGradient", path: "/components/noise-gradient" },
  { name: "Fireworks", path: "/components/fireworks" },
  { name: "BubbleUniverse", path: "/components/bubble-universe" },
  { name: "SakuraBlossom", path: "/components/sakura-blossom" },
  { name: "GameOfLife", path: "/components/game-of-life" },
  { name: "Rain", path: "/components/rain" },
  { name: "Lightning", path: "/components/lightning" },
  { name: "FireEffect", path: "/components/fire-effect" },
  { name: "ParticleField", path: "/components/particle-field" },
  { name: "ReactionDiffusion", path: "/components/reaction-diffusion" },
  { name: "AuroraBorealis", path: "/components/aurora-borealis" },
  { name: "Spirograph", path: "/components/spirograph" },
  { name: "SandSimulation", path: "/components/sand-simulation" },
  { name: "WaveInterference", path: "/components/wave-interference" },
  { name: "DiffusionAggregation", path: "/components/diffusion-aggregation" },
  { name: "Kaleidoscope", path: "/components/kaleidoscope" },
  { name: "VoronoiCells", path: "/components/voronoi-cells" },
  { name: "SlimeMold", path: "/components/slime-mold" },
  { name: "WatercolorBloom", path: "/components/watercolor-bloom" },
  { name: "PendulaWave", path: "/components/pendula-wave" },
  { name: "CrystalGrowth", path: "/components/crystal-growth" },
  { name: "NeuralWeb", path: "/components/neural-web" },
  { name: "Metaballs", path: "/components/metaballs" },
  { name: "AntColony", path: "/components/ant-colony" },
  { name: "MagneticField", path: "/components/magnetic-field" },
  { name: "BlackHole", path: "/components/black-hole" },
  { name: "GalaxySpiral", path: "/components/galaxy-spiral" },
  { name: "TornadoVortex", path: "/components/tornado-vortex" },
  { name: "SolarFlare", path: "/components/solar-flare" },
];

const MOOD_CHIPS = ["calm", "cozy", "night", "ocean", "spooky", "space"];

const CSS = `
.sidebar {
  position: relative;
  z-index: 5;
  width: var(--sidebar-w);
  height: 100%;
  background: var(--grain), var(--sidebar-bg);
  box-shadow: .5px 0 0 rgba(var(--shadow-ink), .2), 6px 0 20px -4px rgba(var(--shadow-ink), .14);
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  padding: 0 0 24px;
}
.sidebar-logo-area {
  display: flex;
  align-items: center;
  padding: 20px 20px 16px;
  margin-bottom: 4px;
  flex-shrink: 0;
}

.sidebar-logo {
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
}
.sidebar-logo-img {
  width: 44px !important;
  height: 44px !important;
  object-fit: contain;
}
.sidebar-logo-name {
  font-family: var(--font-display);
  font-size: 17px;
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.01em;
  color: var(--text-1);
}

.sidebar-components-scroll {
  flex: 1;
  overflow-y: auto;
  min-height: 0;
}

.sidebar-section { padding: 0 14px; margin-bottom: 8px; }

.sidebar-label {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-3);
  padding: 0 12px;
  margin: 18px 0 8px;
}
.sidebar-section:first-of-type .sidebar-label { margin-top: 8px; }
.sidebar-section-start {
  position: relative;
  padding-bottom: 14px;
  margin-bottom: 4px;
}
.sidebar-section-start::after {
  content: "";
  position: absolute;
  left: 20px;
  right: 20px;
  bottom: 0;
  height: 1px;
  background: var(--border);
}

/* search: a cream slip pressed into the sheet, pinned while the list scrolls */
.sidebar-find {
  position: sticky;
  top: 0;
  z-index: 2;
  margin: 0 -14px 6px;
  padding: 2px 14px 10px;
  background: var(--grain), var(--sidebar-bg);
}
/* soft fade so links scrolling under the pinned search don't peek out below it */
.sidebar-find::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  height: 14px;
  background: var(--grain), var(--sidebar-bg);
  -webkit-mask-image: linear-gradient(#000, #0000);
          mask-image: linear-gradient(#000, #0000);
  pointer-events: none;
}
.sidebar-search-box { position: relative; }
.sidebar-search-icon {
  position: absolute;
  left: 11px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-2);
  pointer-events: none;
  transition: color 160ms var(--ease);
}
.sidebar-search {
  display: block;
  width: 100%;
  height: 40px;
  padding: 0 34px 0 34px;
  font: inherit;
  font-size: 14px;
  color: var(--text-1);
  background: #fff;
  border: 1px solid var(--border-mid);
  border-radius: var(--r);
  box-shadow: inset 0 1px 2px rgba(var(--shadow-ink), .08);
  outline: none;
  transition: border-color 160ms var(--ease), box-shadow 160ms var(--ease);
  -webkit-appearance: none;
  appearance: none;
}
.sidebar-search::-webkit-search-cancel-button { display: none; }
.sidebar-search::placeholder { color: var(--text-2); opacity: .7; }
.sidebar-search:hover { border-color: var(--text-2); }
.sidebar-search:focus-visible {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-mid);
}
.sidebar-search-box:focus-within .sidebar-search-icon { color: var(--accent); }
.sidebar-search-kbd, .sidebar-search-clear {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
}
.sidebar-search-kbd {
  font-family: var(--mono);
  font-size: 11px;
  line-height: 1;
  color: var(--text-2);
  padding: 3px 6px;
  border: 1px solid var(--border-mid);
  border-radius: 3px;
  background: var(--bg-subtle);
  pointer-events: none;
}
.sidebar-search-box:focus-within .sidebar-search-kbd { opacity: 0; }
.sidebar-search-clear {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: var(--bg-subtle);
  color: var(--text-2);
  cursor: pointer;
}
.sidebar-search-clear:hover { background: var(--accent-soft); color: var(--accent); }
.sidebar-moods { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 9px; }
.sidebar-mood {
  font: 500 12.5px/1 var(--font);
  padding: 6px 10px;
  border: none;
  border-radius: 999px;
  background: var(--bg-subtle);
  color: var(--text-2);
  cursor: pointer;
  transition: background 160ms var(--ease), color 160ms var(--ease);
}
.sidebar-mood:hover { color: var(--accent-deep); background: var(--accent-soft); }
.sidebar-search-count {
  margin-top: 8px;
  font-family: var(--mono);
  font-size: 11px;
  color: var(--text-2);
}
.sidebar-empty { padding: 8px 12px; font-size: 13px; line-height: 1.5; color: var(--text-2); }

.sidebar-link {
  display: flex;
  align-items: center;
  padding: 8px 12px;
  margin: 1px 0;
  border-radius: var(--r-sm);
  font-size: 14px;
  font-weight: 500;
  color: var(--text-2);
  text-decoration: none;
  position: relative;
  transition: background 160ms var(--ease), color 160ms var(--ease);
  line-height: 1.35;
}
.sidebar-link:hover {
  background: var(--bg-subtle);
  color: var(--text-1);
}
/* the page you're on is a slip of terracotta-tinted paper */
.sidebar-link.active {
  background: var(--accent-soft);
  color: var(--accent-deep);
  font-weight: 600;
}

.sidebar-divider {
  height: 1px;
  background: var(--border);
  margin: 10px 20px 14px;
}

.sidebar-playground-link {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 10px 14px;
  border-radius: var(--r);
  font-size: 14px;
  font-weight: 600;
  color: #fff;
  background: var(--accent);
  text-decoration: none;
  position: relative;
  box-shadow: var(--lift-ink);
  transition: background 160ms var(--ease);
}
.sidebar-playground-link:hover { background: var(--accent-hover); }
.sidebar-playground-link:active, .sidebar-playground-link.active { background: var(--accent-deep); }

.sidebar-close {
  display: none;
  margin-left: auto;
  width: 44px;
  height: 44px;
  border-radius: var(--r);
  border: none;
  background: var(--bg-subtle);
  cursor: pointer;
  align-items: center;
  justify-content: center;
  color: var(--text-1);
  flex-shrink: 0;
  font-size: 16px;
  line-height: 1;
}

.sidebar-overlay {
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(43,33,24,0.5);
  z-index: 40;
}

@media (max-width: 768px) {
  .sidebar {
    position: fixed;
    top: 0;
    left: 0;
    width: min(var(--sidebar-w), 85vw);
    height: 100%;
    z-index: 50;
    transform: translateX(calc(-100% - 16px));
    transition: transform 240ms var(--ease);
  }
  .sidebar.open { transform: translateX(0); }
  .sidebar-close { display: flex; }
  .sidebar-overlay.open { display: block; }
}
`;

function NavItem({ to, children, end }: { to: string; children: React.ReactNode; end?: boolean }) {
  const match = useMatch({ path: to, end: end ?? true });
  const isActive = Boolean(match);
  return (
    <NavLink
      to={to}
      end={end}
      className={`sidebar-link${isActive ? " active" : ""}`}
      aria-current={isActive ? "page" : undefined}
    >
      {children}
    </NavLink>
  );
}

interface SidebarProps {
  open?: boolean;
  onClose?: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const playgroundMatch = useMatch("/playground");
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const links = searchComponents(COMPONENT_LINKS, query);

  // "/" focuses search from anywhere, like GitHub and most docs sites
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key !== "/" || e.metaKey || e.ctrlKey || t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
      e.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {open !== undefined && (
        <div
          className={`sidebar-overlay${open ? " open" : ""}`}
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <nav
        className={`sidebar${open ? " open" : ""}`}
        aria-label="Docs navigation"
      >
        <div className="sidebar-logo-area">
          <Link to="/" className="sidebar-logo" onClick={onClose}>
            <img className="sidebar-logo-img" src="/logo.svg" alt="own-the-canvas logo" />
            <span className="sidebar-logo-name">own-the-canvas</span>
          </Link>
          {onClose && (
            <button className="sidebar-close" onClick={onClose} aria-label="Close navigation">
              <svg width="14" height="14" viewBox="0 0 10 10" aria-hidden="true">
                <path d="M1.5 1.5l7 7M8.5 1.5l-7 7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            </button>
          )}
        </div>

        <div className="sidebar-section sidebar-section-start">
          <div className="sidebar-label">Getting Started</div>
          <NavItem to="/" end>Introduction</NavItem>
          <NavItem to="/overview">Installation</NavItem>
        </div>

        <div className="sidebar-components-scroll">
          <div className="sidebar-section">
            <div className="sidebar-label">Components</div>
            <div className="sidebar-find" role="search">
              <div className="sidebar-search-box">
                <svg className="sidebar-search-icon" width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <circle cx="7" cy="7" r="4.75" stroke="currentColor" strokeWidth="1.8" />
                  <path d="M10.6 10.6 14 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
                <input
                  ref={inputRef}
                  type="search"
                  className="sidebar-search"
                  placeholder="Name or vibe…"
                  aria-label="Search components by name or mood"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Escape" && setQuery("")}
                />
                {query ? (
                  <button
                    type="button"
                    className="sidebar-search-clear"
                    aria-label="Clear search"
                    onClick={() => { setQuery(""); inputRef.current?.focus(); }}
                  >
                    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
                      <path d="M1.5 1.5l7 7M8.5 1.5l-7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  </button>
                ) : (
                  <kbd className="sidebar-search-kbd" aria-hidden="true">/</kbd>
                )}
              </div>
              {query ? (
                <div className="sidebar-search-count" aria-live="polite">
                  {links.length} {links.length === 1 ? "match" : "matches"}
                </div>
              ) : (
                <div className="sidebar-moods" aria-label="Try a mood">
                  {MOOD_CHIPS.map((m) => (
                    <button key={m} type="button" className="sidebar-mood" onClick={() => setQuery(m)}>{m}</button>
                  ))}
                </div>
              )}
            </div>
            {links.map((c) => (
              <NavItem key={c.path} to={c.path}>{c.name}</NavItem>
            ))}
            {!links.length && (
              <div className="sidebar-empty">Nothing fits that yet. Try a feeling (cozy, eerie), a place (ocean, forest) or a time (night, winter).</div>
            )}
          </div>
        </div>

        <div className="sidebar-divider" />

        <div className="sidebar-section">
          <NavLink
            to="/playground"
            className={`sidebar-playground-link${playgroundMatch ? " active" : ""}`}
            aria-current={playgroundMatch ? "page" : undefined}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <polygon points="2,1 13,7 2,13" fill="currentColor" opacity="0.8" />
            </svg>
            Playground
          </NavLink>
        </div>
      </nav>
    </>
  );
}

