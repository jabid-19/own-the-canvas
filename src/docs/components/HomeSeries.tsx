import { lazy } from "react";
import { Link } from "react-router-dom";
import { InView } from "./InView";

const InkMountains = lazy(() => import("../../components/InkMountains").then((m) => ({ default: m.InkMountains })));

const PRESETS = ["sumi", "jade", "dusk", "night"];

const CSS = `
.series { margin: 0 0 120px; }
.series-row { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 52px; margin: 0 18px; }
/* each print hangs in its own mat, which needs 18px around it */
.series-print { position: relative; height: 420px; background: var(--bg-subtle); border-radius: 2px; box-shadow: var(--mat); }
.series-print::after { content: ""; position: absolute; inset: 0; pointer-events: none; box-shadow: var(--mat-inner); border-radius: 2px; }
.series-canvas { position: absolute; inset: 0; overflow: hidden; border-radius: 2px; }
.series figcaption { margin-top: 32px; font: 500 14px/1.5 var(--mono); color: var(--text-2); }
.series-more { margin-top: 26px; font-size: 16px; color: var(--text-2); }
.series-more a { font-weight: 600; color: var(--text-1); text-underline-offset: 4px; text-decoration-color: var(--border-mid); }
.series-more a:hover { text-decoration-color: currentColor; }
@media (max-width: 1080px) {
  .series-row { grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 44px; }
  .series-print { height: 300px; }
}
@media (max-width: 768px) {
  .series { margin-bottom: 80px; }
  .series-print { height: 230px; }
}
`;

/** One piece hung four times, once per palette. */
export function HomeSeries() {
  return (
    <section className="series" aria-labelledby="series-heading">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <h2 className="home-grid-title" id="series-heading">One piece, your palette</h2>
      <p className="home-grid-sub">No image or video files. Each print is painted live, in code, in the colors you choose.</p>
      <div className="series-row">
        {PRESETS.map((preset) => (
          <figure key={preset}>
            <div className="series-print" aria-hidden="true">
              <InView className="series-canvas"><InkMountains preset={preset} width="100%" height="100%" /></InView>
            </div>
            <figcaption>preset="{preset}"</figcaption>
          </figure>
        ))}
      </div>
      <p className="series-more">This is <Link to="/components/ink-mountains">InkMountains</Link>. Move your cursor across a print to shift the ridges.</p>
    </section>
  );
}
