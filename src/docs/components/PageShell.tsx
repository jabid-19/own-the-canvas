import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { sceneIndex } from "./PaperScene";

// the sheet peeking out from underneath each page gets a colour picked from its title
const UNDER = ["#f2b134", "#e8795a", "#2f6f73", "#e8795a", "#f2b134", "#f2b134"];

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
  box-shadow: 0 3px 2px rgba(var(--shadow-ink), .22), 0 14px 26px -6px rgba(var(--shadow-ink), .3), 0 34px 60px -20px rgba(var(--shadow-ink), .28);
}
/* a second, offset sheet peeking out underneath */
.page-sheet-wrap::after {
  content: "";
  position: absolute;
  inset: 10px -7px -8px 9px;
  background: var(--grain), var(--under, var(--mustard));
  clip-path: var(--cut-sheet);
  z-index: 0;
  transform: rotate(.35deg);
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

/* washi tape */
.page-eyebrow {
  display: inline-block;
  position: relative;
  font-family: var(--mono);
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: var(--text-1);
  padding: 5px 16px 5px 14px;
  margin-bottom: 14px;
  background: repeating-linear-gradient(-45deg, rgba(242,177,52,.92) 0 7px, rgba(250,199,92,.92) 7px 14px);
  clip-path: polygon(0 0, 100% 0, calc(100% - 5px) 25%, 100% 50%, calc(100% - 5px) 75%, 100% 100%, 0 100%, 5px 75%, 0 50%, 5px 25%);
  transform: rotate(-1.4deg);
}

.page-title {
  font-family: var(--font-display);
  font-size: clamp(34px, 4.6vw, 50px);
  font-weight: 800;
  font-variation-settings: "opsz" 120;
  letter-spacing: -0.02em;
  color: var(--text-1);
  line-height: 1.08;
  margin-bottom: 14px;
  width: fit-content;
  max-width: 100%;
  padding: 0 .12em .02em 0;
  /* a loaded-brush swipe under the title */
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 40' preserveAspectRatio='none'%3E%3Cpath d='M3 26 C30 11 70 31 120 19 C170 9 220 29 297 13 L293 31 C230 41 170 23 120 35 C70 41 30 31 7 37Z' fill='%23f2b134' fill-opacity='.62'/%3E%3C/svg%3E") left bottom / 100% 42% no-repeat;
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
  display: flex;
  align-items: center;
  gap: 12px;
}
/* a fat dab of paint */
.page-h2::before {
  content: "";
  flex: none;
  width: 18px;
  height: 15px;
  border-radius: 55% 45% 50% 50% / 45% 55% 45% 55%;
  background: radial-gradient(circle at 34% 28%, #ffe08a 0 14%, var(--mustard) 40%, #c98f12 100%);
  box-shadow: 2px 3px 0 var(--accent);
  transform: rotate(-12deg);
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

/* a perforated tear line */
.page-divider {
  height: 3px;
  margin: 44px 0;
  background: repeating-linear-gradient(90deg, var(--border-mid) 0 9px, transparent 9px 16px);
}

.page-section { margin-bottom: 48px; }

/* The preview is a window punched through the sheet: framed by a paper mat,
   with the inner edge shadowed so you see the depth of the cut. */
.page-preview {
  border-radius: 2px;
  overflow: hidden;
  background: #17110c;
  height: 320px;
  margin: 44px 34px 34px;
  position: relative;
  /* hung like a painting: canvas edge, cream mat, gilt lip, wooden frame, cast shadow */
  box-shadow:
    0 0 0 12px #f4ecd8,
    0 0 0 13px rgba(43,33,24,.5),
    0 0 0 15px #d8a959,
    0 0 0 16px #8a5a1d,
    0 0 0 27px #8c5a2e,
    0 0 0 28px #4b2d14,
    0 22px 30px 26px rgba(var(--shadow-ink), .3);
}
.page-preview::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  box-shadow: inset 0 6px 10px rgba(0,0,0,.5), inset 5px 0 8px -3px rgba(0,0,0,.35), inset 0 -2px 0 rgba(255,255,255,.08);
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
  padding: 3px 10px 3px 8px;
  box-shadow: var(--lift-1);
  pointer-events: none;
  clip-path: polygon(0 0, 100% 0, calc(100% - 5px) 50%, 100% 100%, 0 100%);
}

.page-preview-playground-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 26px 0 22px;
  padding: 9px 20px;
  font-size: 13px;
  font-weight: 700;
  font-family: var(--mono);
  color: #fff;
  background: var(--grain), var(--accent);
  text-decoration: none;
  border-radius: 4px;
  box-shadow: 0 3px 0 var(--accent-deep), 0 6px 0 rgba(var(--shadow-ink), .18), 0 10px 14px -4px rgba(var(--shadow-ink), .3);
  transition: transform 160ms var(--ease), box-shadow 160ms var(--ease);
}
.page-preview-playground-link:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 0 var(--accent-deep), 0 9px 0 rgba(var(--shadow-ink), .16), 0 14px 18px -4px rgba(var(--shadow-ink), .3);
}
.page-preview-playground-link:active {
  transform: translateY(3px);
  box-shadow: 0 0 0 var(--accent-deep), 0 2px 3px rgba(var(--shadow-ink), .3);
}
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
  background: #fcebb8;
  padding: 16px 24px 16px 20px;
  font-size: 14.5px;
  color: var(--text-1);
  line-height: 1.65;
  margin: 24px 0;
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%);
  box-shadow: inset 0 -3px 0 rgba(120,80,0,.08), inset 4px 0 0 var(--mustard);
}
.page-note::after {
  content: "";
  position: absolute;
  right: 0;
  bottom: 0;
  width: 20px;
  height: 20px;
  background: linear-gradient(135deg, #e3bf60 50%, transparent 50%);
}
.page-note strong { color: var(--accent-deep); }

.page-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  background: var(--bg);
  display: block;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  box-shadow: var(--lift-2);
  border-radius: var(--r);
}
.page-table th {
  background: var(--bg-subtle);
  padding: 9px 16px;
  text-align: left;
  font-family: var(--mono);
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-2);
  border-bottom: 2px solid var(--border-mid);
}
.page-table td {
  padding: 11px 16px;
  border-bottom: 1px dashed var(--border);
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
  .page-preview { height: 240px; margin: 34px 22px 26px; }
}
@media (max-width: 480px) {
  .page-desk { padding: 14px 6px 48px; }
  .page-shell { padding: 28px 16px 56px; }
  .page-preview { margin: 28px 12px 22px; height: 220px; }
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
          ⚡ Try in Playground
        </Link>
      )}
    </>
  );
}
