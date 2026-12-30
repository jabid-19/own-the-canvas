import { useRef } from "react";
import { useCanvasSetup, type FrameInfo } from "../../hooks/useCanvasSetup";
import { usePointer, readPointer, createVelocity } from "../../runtime/fx";
import { mixRgb as mix, rgbOf } from "../../utils/color";
import { noise1 } from "../../runtime/noise";
import { drawCaustics, type CausticCache } from "../../runtime/caustics";

export interface UseKoiPondOptions {
  fishCount: number;
  fishColor: string;
  scaleColor: string;
  waterColor: string;
  rippleColor: string;
  lilyColor: string;
  speed: number;
  interactive: boolean;
  showLilies: boolean;
  caustics: boolean;
}

const SEG = 12;
/** Outline samples per side, packed toward the nose where the curve is tightest. */
const RIM = 18;

export interface Koi {
  x: number; y: number; a: number; v: number;
  /** Current path curvature, in radians per body length. */
  bend: number;
  len: number; z: number; seed: number; tail: number;
  /** Spine points, head first, interleaved x,y. */
  sp: Float32Array;
  /** The spine as drawn: `sp` plus this frame's swimming wave. */
  ds: Float32Array;
  /** Pattern patches in body space: u along the spine 0..1, v across -1..1, r radius (body widths). */
  spots: { u: number; v: number; r: number }[];
  accent: boolean;
}
interface Ripple { x: number; y: number; age: number; life: number; size: number }
interface Pad { x: number; y: number; r: number; rot: number; notch: number; flower: boolean; seed: number; vx: number; vy: number }
export interface Pellet { x: number; y: number; age: number }

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const wrapAngle = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

/** Koi body half-width at u (0 = nose, 1 = tail root), as a fraction of body length. */
export function koiWidth(u: number): number {
  if (u < 0 || u > 1) return 0;
  return 0.125 * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.55)), 0.8) * (1 - 0.55 * u) + 0.014;
}

/** Tightest a joint may bend, in radians. */
export const MAX_JOINT = 0.17;

/** Pull the spine along behind the head at fixed spacing, never folding tighter than a fish can. */
export function followSpine(sp: Float32Array, x: number, y: number, a: number, len: number) {
  const seg = len / (SEG - 1);
  sp[0] = x; sp[1] = y;
  let back = a + Math.PI;
  for (let i = 1; i < SEG; i++) {
    const ax = sp[i * 2 - 2], ay = sp[i * 2 - 1];
    const dir = Math.atan2(sp[i * 2 + 1] - ay, sp[i * 2] - ax);
    back += clamp(wrapAngle(dir - back), -MAX_JOINT, MAX_JOINT);
    sp[i * 2] = ax + Math.cos(back) * seg;
    sp[i * 2 + 1] = ay + Math.sin(back) * seg;
  }
}

export function makeKoi(w: number, h: number, i: number, others: Koi[] = []): Koi {
  const len = Math.min(w, h) * (0.17 + Math.random() * 0.08);
  // best of a few spots: the one farthest from the koi already placed
  let x = w / 2, y = h / 2, room = -1;
  for (let k = 0; k < 8; k++) {
    const cx = w * (0.1 + Math.random() * 0.8), cy = h * (0.1 + Math.random() * 0.8);
    const d = others.reduce((m, g) => Math.min(m, Math.hypot(cx - g.x, cy - g.y)), Infinity);
    if (d > room) { room = d; x = cx; y = cy; }
  }
  const a = Math.random() * Math.PI * 2;
  const sp = new Float32Array(SEG * 2);
  for (let k = 0; k < SEG; k++) { sp[k * 2] = x - Math.cos(a) * len * k / (SEG - 1); sp[k * 2 + 1] = y - Math.sin(a) * len * k / (SEG - 1); }
  const spots: Koi["spots"] = [];
  const n = 2 + Math.floor(Math.random() * 2);
  for (let k = 0; k < n; k++) { // each patch is two lobes, so its edge is uneven
    const u = 0.08 + ((k + Math.random() * 0.7) / n) * 0.75, v = (Math.random() - 0.5) * 1.2, r = 0.5 + Math.random() * 0.5;
    spots.push({ u, v, r }, { u: u + 0.05 + Math.random() * 0.05, v: v + (Math.random() - 0.5) * 1.4, r: r * 0.65 });
  }
  return { x, y, a, v: 0, bend: 0, len, z: 0.55 + Math.random() * 0.45, seed: Math.random() * 100, tail: Math.random() * 6, sp, ds: sp.slice(), spots, accent: i % 3 === 2 };
}

/**
 * Advance one koi. It steers by curvature (radians per body length), so it always swims an arc
 * its body can follow, at any speed. Returns the pellet it ate this step, if any.
 */
export function stepKoi(
  f: Koi, koi: readonly Koi[], food: readonly Pellet[], w: number, h: number, t: number, sec: number,
  speed: number, scare?: { x: number; y: number } | null,
): Pellet | null {
  const U = Math.min(w, h);
  const cruise = U * 0.11 * speed * (0.7 + 0.3 * f.z);
  const cos = Math.cos(f.a), sin = Math.sin(f.a);
  // Turning right round: finish the turn already begun instead of dithering between sides.
  const toward = (ang: number) => {
    const d = wrapAngle(ang - f.a);
    return Math.abs(d) > 2.5 && f.bend ? Math.abs(d) * Math.sign(f.bend) : d;
  };
  let maxBend = 1.1;
  let want = cruise * (0.65 + 0.7 * noise1(t * 0.4 + f.seed, 9)); // kick, then glide
  let bend = (noise1(t * 0.25 + f.seed, 4) - 0.5) * 1.3;

  let ate: Pellet | null = null, best: Pellet | null = null, bd = Infinity;
  for (const pe of food) { // the scent spreads, so a far pellet is noticed in time
    const d = Math.hypot(pe.x - f.x, pe.y - f.y);
    if (d < bd && d < U * (0.9 + pe.age * 0.4)) { bd = d; best = pe; }
  }
  if (best && bd < f.len * 0.15) { ate = best; best = null; }

  let chasing = false;
  if (best) {
    maxBend = 1.7;
    want = cruise * 2.4;
    const da = toward(Math.atan2(best.y - f.y, best.x - f.x));
    // A pellet inside the turning circle would be orbited forever: swim on until it can be reached.
    const R = f.len / maxBend, side = da < 0 ? -1 : 1;
    const inside = Math.hypot(best.x - (f.x - sin * side * R), best.y - (f.y + cos * side * R)) < R * 0.92;
    if (!inside) { chasing = true; bend = da * 3; }
  } else if (scare && Math.hypot(scare.x - f.x, scare.y - f.y) < U * 0.25) {
    maxBend = 1.7;
    want = cruise * 3;
    bend = toward(Math.atan2(f.y - scare.y, f.x - scare.x)) * 3;
  }
  if (!chasing) {
    // Banks turn a koi inward, harder the closer it gets.
    const m = Math.min(f.len * 1.1, U * 0.3);
    const px = clamp((m - f.x) / m, 0, 2) - clamp((f.x - w + m) / m, 0, 2);
    const py = clamp((m - f.y) / m, 0, 2) - clamp((f.y - h + m) / m, 0, 2);
    const push = Math.hypot(px, py);
    if (push > 0) bend += toward(Math.atan2(sin + py * 2, cos + px * 2)) * (1 + push * 2);
    maxBend = Math.min(1.7, maxBend + Math.min(push, 1) * 0.5);
    // Veer around the bodies ahead, unless the bank is closer.
    const lx = f.x + cos * f.len * 0.3, ly = f.y + sin * f.len * 0.3, reach = f.len * 0.6;
    for (const g of koi) {
      if (g === f) continue;
      for (let i = 0; i < SEG; i += 5) {
        const dx = g.sp[i * 2] - lx, dy = g.sp[i * 2 + 1] - ly, d = Math.hypot(dx, dy);
        if (d < reach) bend -= (cos * dy - sin * dx < 0 ? -1 : 1) * (1 - d / reach) * 1.8 / (1 + push * 4);
      }
    }
  }
  f.bend += (clamp(bend, -maxBend, maxBend) - f.bend) * (1 - Math.exp(-sec * 3.5));
  f.v += (want - f.v) * (1 - Math.exp(-sec * 1.5));
  f.a += f.bend * f.v / f.len * sec;
  f.x = clamp(f.x + Math.cos(f.a) * f.v * sec, -f.len, w + f.len);
  f.y = clamp(f.y + Math.sin(f.a) * f.v * sec, -f.len, h + f.len);
  followSpine(f.sp, f.x, f.y, f.a, f.len);

  // The swimming wave travels nose to tail and only touches the drawn spine, so it never builds up.
  const effort = clamp(f.v / Math.max(1, U * 0.11), 0, 2.5);
  f.tail += sec * (1.6 + 4.5 * effort);
  const { sp, ds } = f;
  for (let i = 0; i < SEG; i++) {
    const j = Math.min(SEG - 1, i + 1), q = Math.max(0, i - 1), u = i / (SEG - 1);
    const tx = sp[q * 2] - sp[j * 2], ty = sp[q * 2 + 1] - sp[j * 2 + 1], d = Math.hypot(tx, ty) || 1;
    const off = Math.sin(f.tail - u * 4.5) * (0.006 + 0.05 * u * u) * (0.55 + 0.3 * effort) * f.len;
    ds[i * 2] = sp[i * 2] - ty / d * off;
    ds[i * 2 + 1] = sp[i * 2 + 1] + tx / d * off;
  }
  return ate;
}

/** Point and forward unit tangent on the drawn spine at u (0 = nose, 1 = tail root). */
function spineAt(ds: Float32Array, u: number): [number, number, number, number] {
  const s = clamp(u, 0, 1) * (SEG - 1), i = Math.min(SEG - 2, Math.floor(s)), k = s - i;
  const tan = (n: number, c: number) => ds[Math.max(0, n - 1) * 2 + c] - ds[Math.min(SEG - 1, n + 1) * 2 + c];
  const tx = tan(i, 0) * (1 - k) + tan(i + 1, 0) * k, ty = tan(i, 1) * (1 - k) + tan(i + 1, 1) * k;
  const d = Math.hypot(tx, ty) || 1;
  return [ds[i * 2] + (ds[i * 2 + 2] - ds[i * 2]) * k, ds[i * 2 + 1] + (ds[i * 2 + 3] - ds[i * 2 + 1]) * k, tx / d, ty / d];
}

/**
 * A koi pond from above. Koi swim on a flexible 12-point spine with a full silhouette, painted
 * patches, flapping pectoral fins and a trailing butterfly tail, each casting a soft shadow on the
 * pond floor below. Sunlight caustics wash over the bottom, lily pads (some flowering) float
 * above the fish and drift on the ripples. The cursor leaves ripples; tap to drop a food pellet
 * and the koi race up to eat it.
 */
export function useKoiPond(options: UseKoiPondOptions) {
  const optionsRef = useRef(options);
  optionsRef.current = options;
  const pointer = usePointer();
  const canvasEl = useRef<HTMLCanvasElement | null>(null);
  const velocity = useRef(createVelocity());
  const caustic = useRef<CausticCache | null>(null);
  const s = useRef({ t: 0, w: 0, h: 0, koi: [] as Koi[], ripples: [] as Ripple[], pads: [] as Pad[], food: [] as Pellet[], wake: 0 });

  function layout(w: number, h: number) {
    const st = s.current;
    st.w = w; st.h = h;
    st.koi = [];
    const U = Math.min(w, h);
    st.pads = [];
    const n = Math.max(3, Math.round((w * h) / (U * U) * 3));
    for (let i = 0; i < n; i++) {
      const r = U * (0.06 + Math.random() * 0.06);
      let x = 0, y = 0;
      for (let k = 0; k < 20; k++) { // pads float side by side, not stacked
        x = Math.random() * w; y = Math.random() * h;
        if (st.pads.every((q) => Math.hypot(q.x - x, q.y - y) > q.r + r)) break;
      }
      st.pads.push({
        x, y, r,
        rot: Math.random() * Math.PI * 2, notch: 0.22 + Math.random() * 0.12, flower: i % 3 === 0, seed: Math.random() * 100, vx: 0, vy: 0,
      });
    }
  }

  function draw(ctx: CanvasRenderingContext2D, w: number, h: number, dt: number, frame: FrameInfo) {
    const o = optionsRef.current;
    const st = s.current;
    const sec = dt / 1000;
    const k = dt / 16.67;
    st.t += sec;
    const t = st.t;
    if (st.w !== w || st.h !== h) layout(w, h);
    const U = Math.min(w, h);

    const fishC = rgbOf(o.fishColor), patchC = rgbOf(o.scaleColor), water = rgbOf(o.waterColor, "0,0,0");
    const ripC = rgbOf(o.rippleColor), lily = rgbOf(o.lilyColor);
    const n = clamp(Math.round(o.fishCount), 0, 40);
    while (st.koi.length < n) st.koi.push(makeKoi(w, h, st.koi.length, st.koi));
    st.koi.length = n;

    // ---- input: ripples behind the cursor, food where you tap ----
    const p = readPointer(pointer.current, canvasEl.current);
    const { vx, vy } = velocity.current(p, k);
    const speed = Math.hypot(vx, vy);
    if (o.interactive && p.inside && speed > 2) {
      st.wake -= sec;
      if (st.wake <= 0) { st.ripples.push({ x: p.x, y: p.y, age: 0, life: 1.6, size: U * 0.12 }); st.wake = 0.14; }
    }
    if (o.interactive) {
      for (const tap of p.taps) {
        st.food.push({ x: tap.x, y: tap.y, age: 0 });
        st.ripples.push({ x: tap.x, y: tap.y, age: 0, life: 2.4, size: U * 0.3 });
        if (st.food.length > 12) st.food.shift();
      }
    }
    if (Math.random() < sec * 0.25) st.ripples.push({ x: Math.random() * w, y: Math.random() * h, age: 0, life: 2, size: U * 0.08 }); // a drop from a leaf
    for (const r of st.ripples) r.age += sec;
    st.ripples = st.ripples.filter((r) => r.age < r.life);
    for (const f of st.food) f.age += sec;
    st.food = st.food.filter((f) => f.age < 25);

    // ---- koi ----
    const scare = o.interactive && p.inside && speed > 25 ? p : null; // a splashy hand startles them
    for (const f of st.koi) {
      const ate = stepKoi(f, st.koi, st.food, w, h, t, sec, o.speed, scare);
      if (ate) {
        st.food.splice(st.food.indexOf(ate), 1);
        st.ripples.push({ x: ate.x, y: ate.y, age: 0, life: 1.2, size: U * 0.07 });
      }
    }

    // ---- pond floor ----
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    const floor = ctx.createRadialGradient(w * 0.45, h * 0.4, U * 0.1, w / 2, h / 2, Math.hypot(w, h) * 0.65);
    floor.addColorStop(0, `rgb(${mix(water, "120,140,110", 0.22)})`);
    floor.addColorStop(0.6, `rgb(${water})`);
    floor.addColorStop(1, `rgb(${mix(water, "0,0,0", 0.55)})`);
    ctx.fillStyle = floor;
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 16; i++) { // smooth stones, lit from the upper left, sunk in the murk
      const sx = ((i * 0.618 + 0.13) % 1) * w, sy = ((i * 0.382 + 0.29) % 1) * h, sr = U * (0.03 + (i % 4) * 0.015);
      const lit = ctx.createRadialGradient(sx - sr * 0.35, sy - sr * 0.35, 0, sx, sy, sr);
      lit.addColorStop(0, `rgb(${mix(water, "150,160,135", 0.24)})`);
      lit.addColorStop(1, `rgb(${mix(water, "90,100,85", 0.08)})`);
      ctx.fillStyle = "rgba(0,0,0,0.2)";
      ctx.beginPath(); ctx.ellipse(sx + sr * 0.08, sy + sr * 0.12, sr, sr * 0.75, i, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = lit;
      ctx.beginPath(); ctx.ellipse(sx, sy, sr, sr * 0.7, i, 0, Math.PI * 2); ctx.fill();
    }
    if (o.caustics) drawCaustics(ctx, caustic, w, h, t * 0.8, mix(ripC, "255,255,230", 0.5), 0.2, frame.quality, clamp(w / 37, 7, 26));

    // ---- koi: shadows on the floor, then the fish ----
    const order = st.koi.slice().sort((a, b) => a.z - b.z);
    const outline = (f: Koi, dx: number, dy: number) => {
      const rim: number[] = [];
      for (let i = -RIM; i <= RIM; i++) { // tail to nose down one side, back up the other
        const u = Math.pow(Math.abs(i) / RIM, 1.7);
        const [x, y, tx, ty] = spineAt(f.ds, u);
        const hw = i === 0 ? 0 : koiWidth(u) * f.len * Math.sign(i);
        rim.push(x - ty * hw + dx, y + tx * hw + dy);
      }
      ctx.beginPath();
      ctx.moveTo(rim[0], rim[1]);
      for (let i = 2; i < rim.length - 2; i += 2) ctx.quadraticCurveTo(rim[i], rim[i + 1], (rim[i] + rim[i + 2]) / 2, (rim[i + 1] + rim[i + 3]) / 2);
      ctx.lineTo(rim[rim.length - 2], rim[rim.length - 1]);
      ctx.closePath();
    };
    const tailFin = (f: Koi, dx: number, dy: number) => {
      const sp = f.ds, e = (SEG - 1) * 2;
      const ta = Math.atan2(sp[e + 1] - sp[e - 1], sp[e] - sp[e - 2]);
      const sw = Math.sin(f.tail - 5.6) * 0.3; // the soft fin trails the tail root
      const Lf = f.len * 0.36;
      const bx = sp[e] + dx, by = sp[e + 1] + dy;
      ctx.beginPath();
      ctx.moveTo(bx, by);
      for (const side of [1, -1]) {
        const a1 = ta + side * 0.75 + sw;
        ctx.quadraticCurveTo(bx + Math.cos(ta + side * 0.7 + sw * 0.6) * Lf * 0.55, by + Math.sin(ta + side * 0.7 + sw * 0.6) * Lf * 0.55, bx + Math.cos(a1) * Lf, by + Math.sin(a1) * Lf);
        ctx.quadraticCurveTo(bx + Math.cos(ta + sw) * Lf * 0.7, by + Math.sin(ta + sw) * Lf * 0.7, bx, by);
      }
      ctx.closePath();
    };
    for (const f of order) {
      const off = f.len * (0.18 + 0.25 * (1 - f.z));
      ctx.fillStyle = `rgba(0,0,0,${0.22 + 0.1 * f.z})`;
      outline(f, off * 0.6, off); ctx.fill();
      tailFin(f, off * 0.6, off); ctx.fill();
    }
    for (const f of order) {
      const body = f.accent ? patchC : fishC, patch = f.accent ? fishC : patchC;
      const depth = 0.35 * (1 - f.z); // deeper fish fade into the water
      const bodyC = mix(body, water, depth), patchCol = mix(patch, water, depth);
      const sp = f.ds;
      // paired fins, sculling from the flanks: big pectorals, small pelvics
      ctx.fillStyle = `rgba(${mix(bodyC, "255,255,255", 0.3)},0.6)`;
      for (const [u, size, phase] of [[0.26, 0.17, 0], [0.56, 0.09, 1.5]]) {
        const [cx, cy, tx, ty] = spineAt(sp, u);
        const back = Math.atan2(-ty, -tx), hw = koiWidth(u) * f.len * 0.75, L = f.len * size;
        for (const side of [1, -1]) {
          const px = cx + ty * hw * side, py = cy - tx * hw * side;
          const fa = back + side * (0.85 + 0.25 * Math.sin(f.tail * 0.6 + phase));
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.quadraticCurveTo(px + Math.cos(fa + side * 0.55) * L * 0.8, py + Math.sin(fa + side * 0.55) * L * 0.8, px + Math.cos(fa) * L, py + Math.sin(fa) * L);
          ctx.quadraticCurveTo(px + Math.cos(fa - side * 0.6) * L * 0.8, py + Math.sin(fa - side * 0.6) * L * 0.8, px + Math.cos(back) * L * 0.35, py + Math.sin(back) * L * 0.35);
          ctx.fill();
        }
      }
      ctx.fillStyle = `rgba(${mix(bodyC, "255,255,255", 0.15)},0.75)`;
      tailFin(f, 0, 0); ctx.fill();
      ctx.strokeStyle = `rgba(${mix(bodyC, "255,255,255", 0.4)},0.35)`; // fin rays
      ctx.lineWidth = Math.max(0.5, f.len * 0.006);
      ctx.stroke();
      // body with patches clipped to it
      const bg = ctx.createLinearGradient(sp[0], sp[1], sp[(SEG - 1) * 2], sp[(SEG - 1) * 2 + 1]);
      bg.addColorStop(0, `rgb(${mix(bodyC, "255,255,255", 0.12)})`);
      bg.addColorStop(1, `rgb(${mix(bodyC, "0,0,0", 0.12)})`);
      ctx.fillStyle = bg;
      outline(f, 0, 0); ctx.fill();
      ctx.save();
      outline(f, 0, 0); ctx.clip();
      ctx.fillStyle = `rgb(${patchCol})`;
      for (const sp2 of f.spots) {
        const [x, y, tx, ty] = spineAt(sp, sp2.u);
        const hw = koiWidth(sp2.u) * f.len;
        const cx = x - ty * hw * sp2.v, cy = y + tx * hw * sp2.v;
        ctx.beginPath(); ctx.ellipse(cx, cy, hw * sp2.r * 1.4, hw * sp2.r, Math.atan2(ty, tx), 0, Math.PI * 2); ctx.fill();
      }
      // dorsal sheen along the spine, catching the light
      ctx.strokeStyle = `rgba(255,255,255,${0.18 * f.z})`;
      ctx.lineWidth = f.len * 0.03;
      ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(sp[2], sp[3]);
      for (let i = 2; i < SEG - 2; i++) ctx.lineTo(sp[i * 2], sp[i * 2 + 1]);
      ctx.stroke();
      ctx.restore();
      // eyes
      const [ex, ey, hx, hy] = spineAt(sp, 0.075);
      ctx.fillStyle = "rgba(10,10,10,0.8)";
      for (const side of [1, -1]) {
        const o2 = koiWidth(0.075) * f.len * 0.8 * side;
        ctx.beginPath(); ctx.arc(ex - hy * o2, ey + hx * o2, Math.max(0.8, f.len * 0.012), 0, Math.PI * 2); ctx.fill();
      }
    }

    // food pellets on the surface
    ctx.fillStyle = "rgb(190,140,80)";
    for (const pe of st.food) {
      const bob = Math.sin(pe.age * 3) * 0.5;
      ctx.beginPath(); ctx.arc(pe.x, pe.y + bob, Math.max(1.5, U * 0.006), 0, Math.PI * 2); ctx.fill();
    }

    // ---- ripples: a bright crest with a dark trough behind it ----
    ctx.lineWidth = 1.4;
    for (const r of st.ripples) {
      const k2 = r.age / r.life;
      const rad = r.size * (0.1 + k2);
      const a = (1 - k2) * (1 - k2);
      ctx.strokeStyle = `rgba(${mix(ripC, "255,255,255", 0.4)},${0.5 * a})`;
      ctx.beginPath(); ctx.arc(r.x, r.y, rad, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = `rgba(${mix(water, "0,0,0", 0.4)},${0.35 * a})`;
      ctx.beginPath(); ctx.arc(r.x, r.y, rad * 0.88, 0, Math.PI * 2); ctx.stroke();
      if (r.size > U * 0.2) { ctx.strokeStyle = `rgba(${ripC},${0.3 * a})`; ctx.beginPath(); ctx.arc(r.x, r.y, rad * 0.6, 0, Math.PI * 2); ctx.stroke(); }
    }

    // ---- lily pads, floating above it all ----
    if (o.showLilies) {
      for (const pad of st.pads) {
        for (const r of st.ripples) { // ripples nudge the pads
          const dx = pad.x - r.x, dy = pad.y - r.y, d = Math.hypot(dx, dy) || 1;
          const front = r.size * (0.1 + r.age / r.life);
          if (Math.abs(d - front) < pad.r) { const f = (1 - r.age / r.life) * 6 * sec; pad.vx += (dx / d) * f * U * 0.02; pad.vy += (dy / d) * f * U * 0.02; }
        }
        pad.vx *= Math.exp(-sec * 0.8); pad.vy *= Math.exp(-sec * 0.8);
        pad.x += pad.vx * sec + Math.sin(t * 0.1 + pad.seed) * sec * 2;
        pad.y += pad.vy * sec + Math.cos(t * 0.08 + pad.seed) * sec * 2;
        if (pad.x < -pad.r) pad.x = w + pad.r; else if (pad.x > w + pad.r) pad.x = -pad.r;
        if (pad.y < -pad.r) pad.y = h + pad.r; else if (pad.y > h + pad.r) pad.y = -pad.r;
        for (const q of st.pads) { // pads that touch ease apart
          if (q === pad) continue;
          const dx = pad.x - q.x, dy = pad.y - q.y, d = Math.hypot(dx, dy) || 1, over = pad.r + q.r - d;
          if (over > 0) { const f = over * Math.min(1, sec) / d; pad.x += dx * f; pad.y += dy * f; }
        }
        pad.rot += Math.sin(t * 0.2 + pad.seed) * sec * 0.05;
        const padPath = (dx: number, dy: number) => {
          ctx.beginPath();
          ctx.moveTo(pad.x + dx, pad.y + dy);
          ctx.arc(pad.x + dx, pad.y + dy, pad.r, pad.rot + pad.notch / 2, pad.rot + Math.PI * 2 - pad.notch / 2);
          ctx.closePath();
        };
        ctx.fillStyle = "rgba(0,0,0,0.28)";
        padPath(pad.r * 0.12, pad.r * 0.18); ctx.fill();
        const pg = ctx.createRadialGradient(pad.x - pad.r * 0.3, pad.y - pad.r * 0.3, pad.r * 0.1, pad.x, pad.y, pad.r);
        pg.addColorStop(0, `rgb(${mix(lily, "255,255,200", 0.18)})`);
        pg.addColorStop(0.85, `rgb(${lily})`);
        pg.addColorStop(1, `rgb(${mix(lily, "0,0,0", 0.35)})`);
        ctx.fillStyle = pg;
        padPath(0, 0); ctx.fill();
        ctx.strokeStyle = `rgba(${mix(lily, "0,0,0", 0.3)},0.5)`; // veins from the notch
        ctx.lineWidth = Math.max(0.6, pad.r * 0.025);
        for (let i = 1; i < 10; i++) {
          const a = pad.rot + pad.notch / 2 + (i / 10) * (Math.PI * 2 - pad.notch);
          ctx.beginPath(); ctx.moveTo(pad.x, pad.y); ctx.lineTo(pad.x + Math.cos(a) * pad.r * 0.92, pad.y + Math.sin(a) * pad.r * 0.92); ctx.stroke();
        }
        ctx.strokeStyle = `rgba(${mix(lily, "255,255,220", 0.4)},0.45)`; // wet rim
        ctx.beginPath(); ctx.arc(pad.x, pad.y, pad.r * 0.97, pad.rot + Math.PI + 0.4, pad.rot + Math.PI * 1.6); ctx.stroke();
        if (pad.flower) { // a waterlily: two rings of pointed petals
          const fx = pad.x + Math.cos(pad.rot + Math.PI) * pad.r * 0.25, fy = pad.y + Math.sin(pad.rot + Math.PI) * pad.r * 0.25;
          const petal = mix(lily, "255,190,215", 0.75);
          for (let ring = 0; ring < 2; ring++) {
            const np = 8, pr = pad.r * (ring ? 0.32 : 0.48);
            for (let i = 0; i < np; i++) {
              const a = (i + ring * 0.5) / np * Math.PI * 2 + pad.seed;
              ctx.fillStyle = `rgb(${ring ? mix(petal, "255,255,255", 0.45) : petal})`;
              ctx.beginPath();
              ctx.moveTo(fx, fy);
              ctx.quadraticCurveTo(fx + Math.cos(a - 0.35) * pr * 0.7, fy + Math.sin(a - 0.35) * pr * 0.7, fx + Math.cos(a) * pr, fy + Math.sin(a) * pr);
              ctx.quadraticCurveTo(fx + Math.cos(a + 0.35) * pr * 0.7, fy + Math.sin(a + 0.35) * pr * 0.7, fx, fy);
              ctx.fill();
            }
          }
          ctx.fillStyle = "rgb(250,210,90)";
          ctx.beginPath(); ctx.arc(fx, fy, pad.r * 0.09, 0, Math.PI * 2); ctx.fill();
        }
      }
    }

    // surface sheen: the sky's reflection
    const sheen = ctx.createLinearGradient(0, 0, w, h);
    sheen.addColorStop(0, "rgba(255,255,255,0.06)");
    sheen.addColorStop(0.4, "rgba(255,255,255,0)");
    sheen.addColorStop(1, "rgba(255,255,255,0.03)");
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, w, h);
  }

  const setup = useCanvasSetup({ onFrame: draw });
  canvasEl.current = setup.canvas;
  return setup;
}
