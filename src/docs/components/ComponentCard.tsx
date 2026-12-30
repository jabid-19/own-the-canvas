import React, { Suspense, useState } from "react";
import { Link } from "react-router-dom";
import { ComponentIcon } from "./ComponentIcon";

const CSS = `
/* Each card is a cream sheet on one tinted sheet. Component accents range from neon to near-white,
   so they are pulled to one lightness and chroma band here: the whole grid reads as one paper stock. */
.cc-wrap {
  position: relative;
  --cut: var(--cut-a);
  --tint: color-mix(in srgb, var(--card-accent, #dfae55) 55%, #a08f78);
  --tint-soft: color-mix(in srgb, var(--tint) 34%, #fdfaf3);
  --tint-deep: color-mix(in srgb, var(--tint) 60%, #2b2118);
  filter: var(--drop-2);
  transition: filter 260ms var(--ease);
}
@supports (color: oklch(from red l c h)) {
  .cc-wrap {
    --tint: oklch(from var(--card-accent, #dfae55) clamp(.6, l, .74) min(c, .1) h);
    --tint-soft: oklch(from var(--card-accent, #dfae55) .9 min(c, .04) h);
    --tint-deep: oklch(from var(--card-accent, #dfae55) .42 min(c, .08) h);
  }
}
.cc-wrap:nth-of-type(4n+2) { --cut: var(--cut-b); }
.cc-wrap:nth-of-type(4n+3) { --cut: var(--cut-c); }
.cc-wrap:nth-of-type(4n+4) { --cut: var(--cut-d); }

.cc-wrap::before {
  content: "";
  position: absolute;
  inset: 0;
  clip-path: var(--cut);
  background: var(--tint);
  transform: translateY(5px);
  transition: transform 260ms var(--ease);
}
.cc-wrap:hover { filter: var(--drop-3); }
.cc-wrap:hover::before { transform: translateY(7px); }

.component-card {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  height: 100%;
  clip-path: var(--cut);
  text-decoration: none;
  color: inherit;
  transition: transform 260ms var(--ease);
  background: var(--grain), var(--bg);
}
.cc-wrap:hover .component-card { transform: translateY(-3px); }
.component-card:focus-visible {
  outline: 3px solid var(--navy);
  outline-offset: -6px;
}

.component-card-preview {
  height: 176px;
  overflow: hidden;
  background: #17110c;
  position: relative;
  flex-shrink: 0;
  border-radius: 2px;
  margin: 12px 12px 0;
}
/* punched-window edge shadow over the canvas */
.component-card-preview::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 3;
  border-radius: 2px;
  box-shadow: inset 0 0 0 .5px rgba(var(--shadow-ink), .35), inset 0 2px 5px rgba(var(--shadow-ink), .3);
}

.component-card-preview canvas {
  width: 100% !important;
  height: 100% !important;
}

.component-card-canvas {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 200ms var(--ease);
}
.component-card-canvas.visible {
  opacity: 1;
}

/* Placeholder: a tinted sheet with a round window cut in it, the component's glyph lying inside */
.component-card-placeholder {
  position: absolute;
  inset: 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  background: var(--grain), var(--tint-soft);
  transition: opacity 200ms var(--ease);
}
.component-card-placeholder::before {
  content: "";
  position: absolute;
  width: 128px;
  height: 128px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--tint-soft) 45%, #fffdf8);
  box-shadow: inset 0 2px 5px rgba(var(--shadow-ink), .26), inset 0 0 0 .5px rgba(var(--shadow-ink), .2), 0 1px 0 rgba(255,255,255,.7);
}
.component-card-placeholder.hidden {
  opacity: 0;
  pointer-events: none;
}

.component-card-placeholder-icon {
  width: 68px;
  height: 68px;
  color: var(--tint-deep);
  position: relative;
  z-index: 1;
  user-select: none;
  pointer-events: none;
  filter: drop-shadow(0 1.5px 1.5px rgba(var(--shadow-ink), .28));
}


.component-card-play {
  position: absolute;
  inset: 0;
  z-index: 4;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(43,33,24,.35);
  color: #fff;
  opacity: 0;
  transition: opacity 200ms var(--ease);
  cursor: pointer;
}
@media (max-width: 600px) {
  .component-card-preview { height: 150px; }
  .component-card-placeholder:not(.hidden) ~ .component-card-play {
    opacity: 1;
    background: transparent;
    color: var(--text-1);
    align-items: flex-start;
    justify-content: flex-end;
    padding: 12px;
  }
}
.component-card-body {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 18px 20px 20px;
  flex: 1;
}

.component-card-name {
  font-family: var(--font-display);
  font-size: 19px;
  font-weight: 700;
  color: var(--text-1);
  letter-spacing: -0.01em;
  margin-bottom: 4px;
}

.component-card-desc {
  font-size: 14px;
  color: var(--text-2);
  line-height: 1.55;
  margin-bottom: 16px;
}

.component-card-footer-play {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-top: auto;
  padding: 0 12px;
  min-height: 34px;
  font: 600 13px/1 var(--font);
  color: var(--text-1);
  background: var(--bg-subtle);
  border: none;
  border-radius: var(--r-sm);
  cursor: pointer;
  transition: background 150ms var(--ease);
}
.component-card-footer-play:hover { background: var(--border); }
.component-card-footer-play:active { background: var(--border-mid); }
`;

const PlayIcon = ({ size = 10 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 10 10" fill="currentColor" aria-hidden="true"><path d="M2 .8v8.4L9 5z" /></svg>
);
const StopIcon = () => (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" aria-hidden="true"><rect x="1.5" y="1.5" width="7" height="7" rx="1" /></svg>
);

interface ComponentCardProps {
  name: string;
  description: string;
  path: string;
  accent: string;
  preview: React.ReactNode;
}

export function ComponentCard({ name, description, path, accent, preview }: ComponentCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="cc-wrap" style={{ "--card-accent": accent } as React.CSSProperties}>
      <Link
          to={path}
          className="component-card"
          data-testid="component-card"
          // Touch fires enter just before click, so the Preview button would switch on and straight off again.
          onPointerEnter={(e) => { if (e.pointerType !== "touch") setHovered(true); }}
          onMouseLeave={() => setHovered(false)}
        >
        <div className="component-card-preview" aria-hidden="true">
          <div className={`component-card-placeholder${hovered ? " hidden" : ""}`}>
            <ComponentIcon name={name} className="component-card-placeholder-icon" />
          </div>
          <div className={`component-card-canvas${hovered ? " visible" : ""}`}>
            {hovered ? <Suspense fallback={null}>{preview}</Suspense> : null}
          </div>
          <div className="component-card-play" onClick={() => setHovered(true)}><PlayIcon size={20} /></div>
        </div>
        <div className="component-card-body">
          <div className="component-card-name">
            {name}
          </div>
          <div className="component-card-desc">{description}</div>
          <button
            className="component-card-footer-play"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setHovered(v => !v);
            }}
            aria-label={hovered ? "Stop preview" : "Play preview"}
          >
            {hovered ? <StopIcon /> : <PlayIcon />}
            {hovered ? "Stop" : "Preview"}
          </button>
        </div>
      </Link>
      </div>
    </>
  );
}
