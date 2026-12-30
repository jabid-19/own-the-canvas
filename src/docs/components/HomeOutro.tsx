import { lazy, useState } from "react";
import { InView } from "./InView";

const PaperLanterns = lazy(() => import("../../components/PaperLanterns").then((m) => ({ default: m.PaperLanterns })));

const INSTALL_CMD = "npm install own-the-canvas";

const CSS = `
.outro { position: relative; margin-top: 110px; overflow: hidden; background: #0b0612; color: #fdfaf3; box-shadow: inset 0 3px 7px rgba(0,0,0,.4); }
.outro-canvas { position: absolute; inset: 0; }
/* content sits low, so lanterns have sky to rise into above the sheet */
.outro-body { position: relative; max-width: 1120px; min-height: 680px; margin: 0 auto; padding: 200px 36px 28px; display: flex; flex-direction: column; align-items: flex-start; }
.outro-sheet-wrap { max-width: 560px; margin-top: auto; filter: var(--drop-3); }
.outro-sheet { padding: 36px 40px 38px; color: var(--text-1); background: var(--grain), var(--bg); clip-path: var(--cut-d); }
.outro h2 { font-family: var(--font-display); font-size: clamp(32px, 3.8vw, 44px); font-weight: 500; font-variation-settings: "opsz" 144; letter-spacing: -0.02em; line-height: 1.08; text-wrap: balance; }
.outro p { margin-top: 14px; font-size: 16.5px; color: var(--text-2); }
.outro-install {
  display: flex; align-items: center; justify-content: space-between; gap: 20px;
  width: 100%; min-height: 54px; margin-top: 24px; padding: 0 18px;
  font: 500 15px/1.3 var(--mono); text-align: left;
  color: var(--text-1); background: var(--bg-subtle); border: 1px solid var(--border-mid); border-radius: var(--r-sm); cursor: pointer;
  transition: background 150ms var(--ease);
}
.outro-install:hover { background: var(--border); }
.outro-install:active { transform: translateY(1px); }
.outro-install span + span { font: 600 14px/1 var(--font); color: var(--accent-deep); }
.outro-foot { width: 100%; margin-top: 48px; font-size: 14px; color: #e3dccb; text-shadow: 0 0 4px #0b0612; }
@media (max-width: 768px) {
  .outro { margin-top: 72px; }
  .outro-body { min-height: 600px; padding: 160px 16px 24px; }
  .outro-sheet { padding: 28px 20px; }
  .outro-install { font-size: 13px; padding: 0 14px; }
}
`;

export function HomeOutro() {
  const [copied, setCopied] = useState(false);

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
    <section className="outro" aria-labelledby="install-heading">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <InView className="outro-canvas"><PaperLanterns collide count={26} size={40} /></InView>
      <div className="outro-body">
        {/* a tap on a solid makes PaperLanterns release one from its top edge */}
        <div className="outro-sheet-wrap" data-otc-solid>
          <div className="outro-sheet">
            <h2 id="install-heading">Hang one on your page</h2>
            <p>Copy the install and a lantern goes up. No dependencies, fully typed and safe to render on the server. Works with React 18 and 19.</p>
            <button type="button" className="outro-install" onClick={copy}>
              <span>{INSTALL_CMD}</span>
              <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>
        </div>
        <footer className="outro-foot">own-the-canvas, MIT License</footer>
      </div>
    </section>
  );
}
