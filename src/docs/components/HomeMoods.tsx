import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { searchComponents } from "../search";
import { InView } from "./InView";

const MCP_CMD = "claude mcp add own-the-canvas -- npx -y own-the-canvas";
const MOODS = ["calm ocean", "cozy", "spooky", "stormy", "celebration", "zen garden"];

export type MoodItem = { name: string; path: string; desc: string; preview: React.ReactNode };

const CSS = `
.moods { margin: 0 0 120px; }
.moods-grid { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 64px; align-items: center; }
.moods-label { display: block; margin: 22px 0 4px; font-size: 15px; color: var(--text-2); }
.moods-input {
  width: 100%;
  padding: 4px 0 8px;
  font-family: var(--font-display);
  font-size: clamp(30px, 3.4vw, 42px);
  font-weight: 500;
  font-style: italic;
  line-height: 1.25;
  color: var(--accent);
  background: none;
  border: 0;
  border-bottom: 2px solid var(--text-1);
  border-radius: 0;
}
.moods-chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 18px; }
.moods-chip {
  min-height: 40px;
  padding: 0 14px;
  font: 600 14px/1 var(--font);
  color: var(--text-1);
  background: var(--bg);
  border: 0;
  border-radius: var(--r-sm);
  box-shadow: var(--lift-1);
  cursor: pointer;
  transition: translate 200ms var(--ease), background 150ms var(--ease);
}
.moods-chip:hover { translate: 0 -2px; }
.moods-chip:active { translate: 0 1px; }
.moods-chip[aria-pressed="true"] { color: #fff; background: var(--accent); }
.moods-hits { margin-top: 28px; min-height: 148px; }
.moods-name { font: 600 17px/1.5 var(--mono); color: var(--text-1); text-underline-offset: 4px; text-decoration-color: var(--border-mid); }
.moods-name:hover { text-decoration-color: currentColor; }
.moods-desc { margin-top: 4px; font-size: 15.5px; color: var(--text-2); }
.moods-also { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 14px; margin-top: 10px; font-size: 15px; color: var(--text-2); }
.moods-also button {
  min-height: 40px;
  font: 600 15px/1 var(--font);
  color: var(--accent-deep);
  background: none;
  border: 0;
  cursor: pointer;
  text-decoration: underline;
  text-decoration-color: var(--border-mid);
  text-underline-offset: 4px;
}
.moods-also button:hover { text-decoration-color: currentColor; }
/* a window cut through two stacked sheets; the mat needs 18px around it */
.moods-window { position: relative; height: 500px; margin: 18px; background: #17110c; border-radius: 2px; box-shadow: var(--mat); }
.moods-window::after { content: ""; position: absolute; inset: 0; pointer-events: none; box-shadow: var(--mat-inner); border-radius: 2px; }
.moods-stage { position: absolute; inset: 0; overflow: hidden; border-radius: 2px; }
.moods-canvas { position: absolute; inset: 0; animation: moods-in 600ms ease-out both; }
@keyframes moods-in { from { opacity: 0; } to { opacity: 1; } }

.moods-ai-wrap { margin-top: 64px; filter: var(--drop-2); }
.moods-ai {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 20px 40px;
  padding: 32px 40px;
  color: #cfdad2;
  background: var(--grain), var(--pine);
  clip-path: var(--cut-b);
}
.moods-ai > div { flex: 1 1 300px; }
.moods-ai h3 { font-family: var(--font-display); font-size: 25px; font-weight: 500; line-height: 1.2; color: #fdfaf3; }
.moods-ai p { margin-top: 6px; font-size: 15.5px; }
.moods-ai a { color: var(--mustard); font-weight: 600; text-underline-offset: 4px; }
.moods-ai :focus-visible { outline-color: var(--mustard); }
.moods-ai-copy {
  display: flex;
  align-items: center;
  gap: 16px;
  max-width: 100%;
  min-height: 48px;
  padding: 8px 14px;
  font: 500 12.5px/1.5 var(--mono);
  text-align: left;
  color: var(--text-1);
  background: var(--bg);
  border: 0;
  border-radius: var(--r-sm);
  cursor: pointer;
}
.moods-ai-copy:hover { background: #fff; }
.moods-ai-copy code { overflow-wrap: anywhere; }
.moods-ai-copy span { font: 600 13px/1 var(--font); color: var(--accent-deep); }

@media (max-width: 1080px) {
  .moods-grid { grid-template-columns: minmax(0, 1fr); gap: 28px; }
  .moods-window { height: 380px; }
}
@media (max-width: 768px) {
  .moods { margin-bottom: 80px; }
  .moods-window { height: 300px; }
  .moods-ai { padding: 28px 20px; }
}
@media (prefers-reduced-motion: reduce) { .moods-canvas { animation: none; } }
`;

export function HomeMoods({ items }: { items: MoodItem[] }) {
  const [text, setText] = useState(MOODS[0]);
  const [query, setQuery] = useState(MOODS[0]);
  const [picked, setPicked] = useState(0);
  const [copied, setCopied] = useState(false);

  // Wait for a pause in typing before swapping the live canvas.
  useEffect(() => {
    const id = setTimeout(() => { setQuery(text); setPicked(0); }, 350);
    return () => clearTimeout(id);
  }, [text]);

  const hits = query.trim().length > 1 ? searchComponents(items, query).slice(0, 4) : [];
  const hit = hits[picked];

  async function copy() {
    try {
      await navigator.clipboard.writeText(MCP_CMD);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard blocked: the command stays on screen to select by hand
    }
  }

  return (
    <section className="moods" aria-labelledby="moods-heading">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="moods-grid">
        <div>
          <h2 className="home-grid-title" id="moods-heading">Find art by feeling</h2>
          <label className="moods-label" htmlFor="mood">I want something</label>
          <input id="mood" className="moods-input" value={text} maxLength={40} autoComplete="off" spellCheck={false} onChange={(e) => setText(e.target.value)} />
          <div className="moods-chips">
            {MOODS.map((m) => (
              <button key={m} type="button" className="moods-chip" aria-pressed={m === text} onClick={() => setText(m)}>{m}</button>
            ))}
          </div>
          <div className="moods-hits" aria-live="polite">
            {hit ? (
              <>
                <Link to={hit.path} className="moods-name">{hit.name}</Link>
                <p className="moods-desc">{hit.desc}</p>
                {hits.length > 1 && (
                  <div className="moods-also">
                    Also fits:
                    {hits.map((h, i) => i !== picked && <button key={h.name} type="button" onClick={() => setPicked(i)}>{h.name}</button>)}
                  </div>
                )}
              </>
            ) : (
              <p className="moods-desc">No match yet. Try a place, a season or a time of day.</p>
            )}
          </div>
        </div>
        <div className="moods-window" aria-hidden="true">
          <InView className="moods-stage">
            {hit && <div className="moods-canvas" key={hit.name}>{hit.preview}</div>}
          </InView>
        </div>
      </div>

      <div className="moods-ai-wrap">
        <div className="moods-ai">
          <div>
            <h3>Your AI can search this way</h3>
            <p>The MCP server runs on your machine, no API key. <Link to="/overview#ai">Cursor and other setups</Link></p>
          </div>
          <button type="button" className="moods-ai-copy" onClick={copy}>
            <code>{MCP_CMD}</code>
            <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
