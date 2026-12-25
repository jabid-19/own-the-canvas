import React, { useId } from "react";

/** Back-to-front paper colours, one hue per scene, pale in the distance and deep up close.
 *  PageShell's UNDER has one matching tint per palette. */
const PALETTES: string[][] = [
  ["#bfd2c8", "#84aaa1", "#48787a", "#234a50"],
  ["#c0ced5", "#8aa5b6", "#4f6f8c", "#294262"],
  ["#ecc9b1", "#d79a7b", "#b05b42", "#743226"],
  ["#cdc7d6", "#9f95b3", "#6b618a", "#3e385b"],
  ["#ead6ab", "#d2ad68", "#a1763a", "#614423"],
  ["#c9d3b4", "#97ac82", "#5c7c5a", "#2d4b3a"],
];

export function sceneIndex(seed: string): number {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) | 0;
  return Math.abs(h) % PALETTES.length;
}

/** A pine: three stacked paper triangles. (x, y) is the base centre. */
function pine(x: number, y: number, s: number) {
  const w = 17 * s;
  const tier = (top: number, half: number, bottom: number) =>
    `M${x} ${y - top} L${x + half} ${y - bottom} L${x - half} ${y - bottom}Z`;
  return (
    tier(58 * s, w * 0.55, 40 * s) + tier(46 * s, w * 0.8, 22 * s) + tier(30 * s, w, 0) +
    `M${x - 2 * s} ${y} h${4 * s} v${8 * s} h${-4 * s}Z`
  );
}

const MOUNTAINS =
  "M0 178 L90 128 C130 106 160 108 200 138 L300 184 L420 112 C450 92 480 95 510 115 L640 192 L760 138 C790 120 820 120 850 138 L980 198 L1090 148 C1130 126 1160 128 1200 148 L1200 300 L0 300Z";
const HILLS_MID =
  "M0 214 C120 180 260 224 420 204 C580 184 700 234 880 209 C1020 191 1120 214 1200 201 L1200 300 L0 300Z";
const HILLS_NEAR =
  "M0 246 C160 223 300 258 480 240 C660 222 820 260 1010 236 C1100 225 1160 234 1200 230 L1200 300 L0 300Z";
const HILLS_FRONT =
  "M0 274 C200 256 380 288 600 272 C820 256 1000 290 1200 268 L1200 300 L0 300Z";

/** Pine positions sit behind the near hills; only their tips poke above the ridge. */
const PINES: [number, number, number][] = [
  [96, 262, 1.1], [128, 258, 0.85], [168, 266, 1.0], [352, 270, 0.9], [388, 272, 1.15],
  [690, 270, 1.0], [724, 266, 0.8], [940, 268, 1.1], [972, 262, 0.9], [1120, 258, 1.0],
];

/**
 * Layered paper-cut landscape. Every hill is its own sheet; a soft upward shadow on each one
 * falls on the sheet behind it. `cream` adds a flat cream sheet at the bottom.
 */
export function PaperScene({ seed = "", className, cream = false }: { seed?: string; className?: string; cream?: boolean }) {
  const uid = useId().replace(/:/g, "");
  const i = sceneIndex(seed);
  const [far, mid, near, front] = PALETTES[i];
  const sunX = 820 + (i % 3) * 110;

  return (
    <svg
      className={className}
      viewBox="0 0 1200 300"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        {/* each sheet: a lit cut edge on top, a tight contact shadow and a soft one on the sheet behind */}
        <filter id={`ao-${uid}`} x="-5%" y="-40%" width="110%" height="180%" colorInterpolationFilters="sRGB">
          <feOffset in="SourceAlpha" dy="1.4" result="down" />
          <feComposite in="SourceAlpha" in2="down" operator="out" result="edge" />
          <feFlood floodColor="#fff" floodOpacity="0.4" />
          <feComposite in2="edge" operator="in" result="lit" />
          <feMerge result="sheet"><feMergeNode in="SourceGraphic" /><feMergeNode in="lit" /></feMerge>
          <feDropShadow in="sheet" dx="0" dy="-1" stdDeviation="1" floodColor="#2b1a08" floodOpacity="0.22" result="near" />
          <feDropShadow in="near" dx="0" dy="-5" stdDeviation="7" floodColor="#2b1a08" floodOpacity="0.26" />
        </filter>
        <filter id={`fl-${uid}`} x="-10%" y="-20%" width="120%" height="160%">
          <feDropShadow dx="1" dy="3" stdDeviation="2" floodColor="#2b1a08" floodOpacity="0.22" />
        </filter>
      </defs>

      {/* sun: three stacked paper discs */}
      <circle cx={sunX} cy="112" r="62" fill="#f6e3cb" filter={`url(#fl-${uid})`} />
      <circle cx={sunX} cy="112" r="46" fill="#f1cfab" filter={`url(#fl-${uid})`} />
      <circle cx={sunX} cy="112" r="30" fill="#fff6e4" filter={`url(#fl-${uid})`} />

      {/* clouds */}
      <g fill="#fffaf0" filter={`url(#fl-${uid})`}>
        <g>
          <circle cx="210" cy="108" r="17" />
          <circle cx="236" cy="98" r="23" />
          <circle cx="266" cy="108" r="15" />
          <rect x="196" y="108" width="84" height="16" rx="8" />
        </g>
        <g transform="translate(470 34) scale(.7)">
          <circle cx="210" cy="108" r="17" />
          <circle cx="236" cy="98" r="23" />
          <circle cx="266" cy="108" r="15" />
          <rect x="196" y="108" width="84" height="16" rx="8" />
        </g>
      </g>

      {/* birds, cut from dark paper */}
      <g fill="none" stroke={front} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.8">
        <path d="M600 120 q11 -13 22 0 q11 -13 22 0" />
        <path d="M652 96 q8 -9 16 0 q8 -9 16 0" />
      </g>

      <path d={MOUNTAINS} fill={far} filter={`url(#ao-${uid})`} />
      <path d={HILLS_MID} fill={mid} filter={`url(#ao-${uid})`} />
      <path d={PINES.map(([x, y, s]) => pine(x, y, s)).join("")} fill={front} filter={`url(#fl-${uid})`} />
      <path d={HILLS_NEAR} fill={near} filter={`url(#ao-${uid})`} />
      <path d={HILLS_FRONT} fill={front} filter={`url(#ao-${uid})`} />
      {cream && <path d="M0 292 C240 280 420 298 640 288 C860 278 1020 300 1200 286 L1200 300 L0 300Z" fill="var(--bg)" filter={`url(#ao-${uid})`} />}
    </svg>
  );
}
