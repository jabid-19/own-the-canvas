import React, { useState } from "react";
import { Link } from "react-router-dom";
import MOODS from "../moods.json";
import { searchComponents } from "../search";

const MCP_CMD = "claude mcp add own-the-canvas -- npx -y own-the-canvas";

const ALL = Object.keys(MOODS).map((name) => ({
  name,
  path: "/components/" + name.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase(),
}));
// Real results from the same search the sidebar runs, so the card never lies.
const EXAMPLES = ["cozy", "spooky", "calm ocean"].map((q) => ({ q, hits: searchComponents(ALL, q).slice(0, 3) }));

const CSS = `
.feat { margin: 0 0 112px; }
.feat-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
  filter: var(--drop-2);
}
.feat-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 30px 28px 28px;
  background: var(--grain), var(--bg);
  clip-path: var(--cut-b);
}
.feat-card:nth-child(3) { clip-path: var(--cut-c); }
.feat-card:nth-child(4) { clip-path: var(--cut-d); }
.feat-tag {
  font-size: 14px;
  font-weight: 600;
  color: var(--accent);
}
.feat-card h3 {
  font-family: var(--font-display);
  font-size: 23px;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.01em;
  color: var(--text-1);
}
.feat-card p { font-size: 15px; line-height: 1.65; color: var(--text-2); }
.feat-link {
  margin-top: auto;
  padding-top: 6px;
  font-weight: 600;
  font-size: 15px;
  color: var(--accent);
  text-decoration: none;
}
.feat-link:hover { color: var(--accent-deep); text-decoration: underline; text-underline-offset: 4px; }

/* the AI card is the headline: the one deep-coloured sheet, text left, a chat slip right */
.feat-ai {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 48px;
  align-items: center;
  padding: 52px 48px;
  background: var(--grain), var(--pine);
  clip-path: var(--cut-a);
}
.feat-ai .feat-tag { color: var(--mustard); }
.feat-ai h3 { font-size: clamp(28px, 3.2vw, 38px); font-weight: 500; font-variation-settings: "opsz" 72; letter-spacing: -0.01em; line-height: 1.12; color: #fdfaf3; }
.feat-ai p { color: #cfdad2; font-size: 16px; }
.feat-ai-copy {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 8px;
  max-width: 100%;
  padding: 10px 12px 10px 14px;
  font-family: var(--mono);
  font-size: 12px;
  color: var(--text-1);
  background: var(--bg);
  border: none;
  border-radius: var(--r);
  box-shadow: var(--lift-ink);
  cursor: pointer;
  text-align: left;
  transition: background 160ms var(--ease);
}
.feat-ai-copy:hover { background: #fff; }
.feat-ai-copy:active { background: var(--bg-subtle); }
.feat-ai :focus-visible { outline-color: var(--mustard); }
.feat-ai-copy code { overflow-wrap: anywhere; line-height: 1.5; }
.feat-ai-copy span {
  flex: none;
  margin-left: auto;
  font-family: var(--font);
  font-size: 12px;
  font-weight: 700;
  color: var(--accent);
}
.feat-ai .feat-link { margin-top: 4px; color: var(--mustard); }
.feat-ai .feat-link:hover { color: #f0cb85; }

.feat-chat {
  font-family: var(--mono);
  font-size: 13px;
  line-height: 1.6;
  color: #e3dccb;
  background: var(--pine-deep);
  border-radius: 3px;
  padding: 24px;
  /* recessed: a window cut through the pine sheet */
  box-shadow: inset 0 2px 6px rgba(0,0,0,.45), inset 0 0 0 .5px rgba(0,0,0,.5), 0 1px 0 rgba(255,255,255,.1);
}
.feat-chat div + div { margin-top: 10px; }
.feat-chat .who { color: var(--mustard); font-weight: 700; }
.feat-chat .tool { color: #a5c7ae; }
.feat-chat .dim { color: #94a79f; }
.feat-chat .tag { color: #ecc0ae; }

.feat-moods { display: flex; flex-direction: column; gap: 8px; margin-top: 4px; }
.feat-mood { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 8px; font-size: 14px; }
.feat-mood q {
  font-family: var(--mono);
  font-size: 12px;
  padding: 2px 8px;
  background: var(--bg-subtle);
  border-radius: var(--r-sm);
  color: var(--text-1);
  quotes: none;
}
.feat-mood a { color: var(--text-2); font-weight: 600; text-decoration: none; }
.feat-mood a:hover { color: var(--accent); text-decoration: underline; }
.feat-kbd {
  font-family: var(--mono);
  font-size: 12px;
  padding: 1px 6px;
  border: 1px solid var(--border-mid);
  border-radius: 3px;
  background: var(--bg-subtle);
}
.feat-list { display: flex; flex-direction: column; gap: 6px; font-size: 14.5px; color: var(--text-2); }
.feat-list li { list-style: none; padding-left: 18px; position: relative; }
.feat-list li::before {
  content: "";
  position: absolute;
  left: 0;
  top: .6em;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--sage);
}

@media (max-width: 960px) {
  .feat-grid { grid-template-columns: 1fr; }
  .feat-ai { grid-template-columns: 1fr; padding: 32px 24px 28px; gap: 24px; }
}
`;

export function HomeFeatures() {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(MCP_CMD).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <section className="feat" aria-labelledby="features-heading">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <h2 className="home-grid-title" id="features-heading">Not just pretty</h2>
      <p className="home-grid-sub">Built for how you actually work: with an AI assistant, on real pages, in production.</p>

      <div className="feat-grid">
        <article className="feat-card feat-ai">
          <div style={{ display: "flex", flexDirection: "column", gap: 12, minWidth: 0 }}>
            <span className="feat-tag">New · MCP server</span>
            <h3>Describe a vibe. Your AI picks the component.</h3>
            <p>
              Connect Claude Code, Cursor or any MCP client. Ask for "a calm night by the water" and it
              finds the right component and writes code with the real props. Runs on your machine, no API key.
            </p>
            <button type="button" className="feat-ai-copy" onClick={copy} aria-label="Copy MCP setup command">
              <code>{MCP_CMD}</code>
              <span>{copied ? "Copied!" : "Copy"}</span>
            </button>
            <Link to="/overview#ai" className="feat-link">Cursor and other setups →</Link>
          </div>
          <div className="feat-chat" aria-hidden="true">
            <div><span className="who">you ›</span> add a calm night-by-the-water background to my hero</div>
            <div className="tool">● list_components <span className="dim">→ 68 components, by mood</span></div>
            <div className="tool">● get_component("MoonlitSea") <span className="dim">→ props, presets</span></div>
            <div>
              <span className="tag">&lt;MoonlitSea</span> preset=<span className="who">"midnight"</span> overlay <span className="tag">/&gt;</span>
            </div>
          </div>
        </article>

        <article className="feat-card">
          <span className="feat-tag">Search</span>
          <h3>Search by mood, not by name</h3>
          <p>Press <kbd className="feat-kbd">/</kbd> and type a feeling. Typos are fine.</p>
          <div className="feat-moods">
            {EXAMPLES.map(({ q, hits }) => (
              <div key={q} className="feat-mood">
                <q>{q}</q>
                {hits.map((h) => <Link key={h.name} to={h.path}>{h.name}</Link>)}
              </div>
            ))}
          </div>
        </article>

        <article className="feat-card">
          <span className="feat-tag">Page-aware</span>
          <h3>Effects that land on your page</h3>
          <p>
            Snow piles on your headline, petals settle on buttons, a cat naps on your title. Mark any element
            with <code className="feat-kbd">data-otc-solid</code> and particles collide with it.
          </p>
          <Link to="/components/snow-drift" className="feat-link">See SnowDrift →</Link>
        </article>

        <article className="feat-card">
          <span className="feat-tag">Production</span>
          <h3>Safe to ship</h3>
          <ul className="feat-list">
            <li>Zero dependencies, tree-shakeable</li>
            <li>Pauses offscreen and in background tabs</li>
            <li>Respects reduced motion</li>
            <li>SSR-safe, React 18 and 19</li>
          </ul>
          <Link to="/overview" className="feat-link">Install guide →</Link>
        </article>
      </div>
    </section>
  );
}
