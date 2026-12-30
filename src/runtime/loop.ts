const MAX_DT = 64;
/** Main-thread ceiling for drawing a reduced-motion still. */
const STILL_BUDGET_MS = 100;

/**
 * Frame loop for effects that manage their own canvas (the rest use useCanvasSetup).
 *
 * Runs `frame` once per animation frame while `canvas` is on screen; `frame` must not
 * reschedule itself. Timestamps come from a clock that stands still while paused and never
 * steps more than 64ms, so an effect picks up where it left off.
 *
 * With prefers-reduced-motion there is no loop: up to `stillFrames` frames run at once, so
 * effects that start empty have something to show, and the result stays put. 0 draws nothing.
 *
 * Call it after the effect's own ResizeObserver is observing: resizing wipes the canvas, and
 * the still has to be redrawn after that. Returns the cleanup function.
 */
export function startLoop(
  canvas: HTMLCanvasElement,
  frame: (now: number) => void,
  stillFrames = 90,
): () => void {
  const mq = typeof window.matchMedia === "function"
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : null;
  let raf = 0;
  let running = false;
  let offscreen = false;
  let last = 0;
  let clock = 1000; // effects read a 0 timestamp as "no previous frame"

  const tick = (t: number) => {
    raf = requestAnimationFrame(tick);
    clock += last ? Math.min(t - last, MAX_DT) : 16;
    last = t;
    frame(clock);
  };

  const drawStill = () => {
    const end = performance.now() + STILL_BUDGET_MS;
    for (let i = 0; i < stillFrames && performance.now() < end; i++) frame((clock += 16));
  };

  const sync = () => {
    const should = !offscreen && !mq?.matches;
    if (should === running) return;
    running = should;
    last = 0;
    if (should) raf = requestAnimationFrame(tick);
    else cancelAnimationFrame(raf);
  };

  const io = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver((entries) => {
    offscreen = !entries[entries.length - 1].isIntersecting;
    sync();
  });
  io?.observe(canvas);

  // Also fires once on observe, which draws the first still.
  const ro = new ResizeObserver(() => { if (mq?.matches) drawStill(); });
  if (canvas.parentElement) ro.observe(canvas.parentElement);

  mq?.addEventListener?.("change", sync);
  sync();

  return () => {
    cancelAnimationFrame(raf);
    io?.disconnect();
    ro.disconnect();
    mq?.removeEventListener?.("change", sync);
  };
}
