import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { sceneIndex } from "./PaperScene";

// the sheet peeking out from underneath each page gets a colour picked from its title
const UNDER = ["#7fa89f", "#86a2b4", "#d09a7e", "#a49ab5", "#d6b578", "#9bb088"];

const CSS = `
.page-desk {
  overflow-x: clip;
  padding: 36px 28px 72px;
}

/* A big sheet of cream paper lying on the kraft desk. The shadow is a separate
   rectangle behind it, because clip-path would cut a box-shadow off. */
.page-sheet-wrap {
  position: relative;
  max-width: 980px;
  margin: 0 auto;
}
.page-sheet-wrap::before {
  content: "";
  position: absolute;
  inset: 8px 6px 0;
  box-shadow: var(--lift-3);
}
/* a tinted sheet peeking out underneath */
.page-sheet-wrap::after {
  content: "";
  position: absolute;
  inset: 8px 0 -6px;
  background: var(--under, var(--mustard));
  clip-path: var(--cut-sheet);
  z-index: 0;
}
.page-sheet {
  position: relative;
  z-index: 1;
  background: var(--grain), var(--bg);
  clip-path: var(--cut-sheet);
}

.page-shell {
  padding: 48px 56px 88px;
}

.page-eyebrow {
  font-size: 15px;
  font-weight: 600;
  color: var(--accent);
  margin-bottom: 10px;
}

.page-title {
  font-family: var(--font-display);
  font-size: clamp(38px, 5vw, 58px);
  font-weight: 500;
  font-variation-settings: "opsz" 144;
  letter-spacing: -0.02em;
  color: var(--text-1);
  line-height: 1.05;
  margin-bottom: 18px;
}

.page-lead {
  font-size: 18px;
  color: var(--text-2);
  line-height: 1.65;
  max-width: 640px;
  margin-bottom: 40px;
}

.page-h2 {
  font-family: var(--font-display);
  font-size: 26px;
  font-weight: 700;
  color: var(--text-1);
  letter-spacing: -0.01em;
  margin: 44px 0 16px;
}
.page-h3 {
  font-family: var(--font-display);
  font-size: 19px;
  font-weight: 700;
  color: var(--text-1);
  margin: 28px 0 10px;
}

.page-p {
  font-size: 15.5px;
  color: var(--text-2);
  line-height: 1.75;
  margin-bottom: 16px;
  max-width: 700px;
}

/* a score line: a crease with a lit edge under it */
.page-divider {
  height: 1px;
  margin: 44px 0;
  background: var(--border);
  box-shadow: 0 1px 0 #fff;
}

.page-section { margin-bottom: 48px; }

/* The preview is a window punched through the sheet: framed by a paper mat,
   with the inner edge shadowed so you see the depth of the cut. */
.page-preview {
  border-radius: 2px;
  overflow: hidden;
  background: #17110c;
  height: 320px;
  margin: 40px 20px 34px;
  position: relative;
  box-shadow: var(--mat);
}
.page-preview::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  box-shadow: var(--mat-inner);
  border-radius: 2px;
}
.page-preview canvas {
  width: 100% !important;
  height: 100% !important;
}
.page-preview-label {
  position: absolute;
  bottom: 12px;
  left: 14px;
  z-index: 2;
  font-size: 11px;
  font-weight: 600;
  color: var(--text-1);
  background: var(--bg);
  font-family: var(--mono);
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: var(--r-sm);
  box-shadow: var(--lift-1);
  pointer-events: none;
}

.page-preview-playground-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 26px 0 22px;
  min-height: 44px;
  padding: 0 20px;
  font-size: 14px;
  font-weight: 600;
  color: #fff;
  background: var(--accent);
  text-decoration: none;
  border-radius: var(--r);
  box-shadow: var(--lift-ink);
  transition: background 160ms var(--ease);
}
.page-preview-playground-link:hover { background: var(--accent-hover); }
.page-preview-playground-link:active { background: var(--accent-deep); }
.page-preview-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #2f9e5f;
  animation: preview-pulse 2s ease-in-out infinite;
}
@keyframes preview-pulse {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0.35; }
}

/* sticky note with a folded corner */
.page-note {
  position: relative;
  background: #f8ecd0;
  padding: 16px 24px 16px 20px;
  font-size: 14.5px;
  color: var(--text-1);
  line-height: 1.65;
  margin: 24px 0;
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%);

}
.page-note::after {
  content: "";
  position: absolute;
  right: 0;
  bottom: 0;
  width: 20px;
  height: 20px;
  background: linear-gradient(135deg, #dcc48f 50%, transparent 50%);
}
.page-note strong { color: var(--accent-deep); }

.page-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  background: var(--bg);
}
.page-table th {
  background: var(--bg-subtle);
  padding: 9px 16px;
  text-align: left;
  font-size: 13px;
  font-weight: 600;
  color: var(--text-2);
  border-bottom: 1px solid var(--border-mid);
}
.page-table td {
  padding: 11px 16px;
  border-bottom: 1px solid var(--border);
  color: var(--text-2);
}
.page-table tr:last-child td { border-bottom: none; }
.page-table code {
  font-family: var(--mono);
  font-size: 13px;
  color: var(--accent);
}

@media (max-width: 768px) {
  .page-desk { padding: 20px 12px 56px; }
  .page-shell { padding: 36px 22px 64px; }
  .page-preview { height: 240px; margin: 34px 18px 28px; }
}
@media (max-width: 480px) {
  .page-desk { padding: 14px 6px 48px; }
  .page-shell { padding: 28px 16px 56px; }
  .page-preview { margin: 28px 18px 26px; height: 220px; }
}
`;

interface PageShellProps {
  eyebrow?: string;
  title: string;
  lead?: string;
  children: React.ReactNode;
}

export function PageShell({ eyebrow, title, lead, children }: PageShellProps) {
  return (
    <>
      <Helmet>
        <title>{title} — React Canvas Component | Own The Canvas</title>
        {lead && <meta name="description" content={lead} />}
      </Helmet>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="page-desk">
        <div className="page-sheet-wrap" style={{ "--under": UNDER[sceneIndex(title)] } as React.CSSProperties}>
          <article className="page-sheet">
            <div className="page-shell">
              {eyebrow && <div className="page-eyebrow">{eyebrow}</div>}
              <h1 className="page-title">{title}</h1>
              {lead && <p className="page-lead">{lead}</p>}
              {children}
            </div>
          </article>
        </div>
      </div>
    </>
  );
}

export function PreviewBox({ children, playgroundId }: { children: React.ReactNode; playgroundId?: string }) {
  return (
    <>
      <div className="page-preview">
        {children}
        <div className="page-preview-label">
          <div className="page-preview-dot" />
          Live preview
        </div>
      </div>
      {playgroundId && (
        <Link to={`/playground?component=${playgroundId}`} className="page-preview-playground-link">
          <svg width="12" height="12" viewBox="0 0 10 10" fill="currentColor" aria-hidden="true"><path d="M2 .8v8.4L9 5z" /></svg>
          Try in Playground
        </Link>
      )}
    </>
  );
}
