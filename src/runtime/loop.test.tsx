import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render } from "@testing-library/react";
import { startLoop } from "./loop";
import { Confetti } from "../components/Confetti";

let queue = new Map<number, FrameRequestCallback>();
let id = 0;
let now = 0;
let reduced = false;
let onPref: (() => void) | null = null;
let onScreen: (v: boolean) => void;
let onResize: () => void;
const disconnect = vi.fn();

function flush(ms = 16) {
  now += ms;
  const q = [...queue.values()];
  queue.clear();
  q.forEach((cb) => cb(now));
}

beforeEach(() => {
  queue.clear();
  now = 5000;
  reduced = false;
  onPref = null;
  disconnect.mockClear();
  vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => { queue.set(++id, cb); return id; });
  vi.stubGlobal("cancelAnimationFrame", (i: number) => queue.delete(i));
  vi.stubGlobal("IntersectionObserver", class {
    constructor(cb: (e: { isIntersecting: boolean }[]) => void) { onScreen = (v) => cb([{ isIntersecting: v }]); }
    observe() {}
    disconnect = disconnect;
  });
  vi.stubGlobal("ResizeObserver", class {
    constructor(cb: () => void) { onResize = cb; }
    observe() {}
    disconnect = disconnect;
  });
  vi.stubGlobal("matchMedia", () => ({
    get matches() { return reduced; },
    addEventListener: (_: string, l: () => void) => { onPref = l; },
    removeEventListener: () => { onPref = null; },
  }));
});
afterEach(() => vi.unstubAllGlobals());

function setup(still?: number) {
  const canvas = document.createElement("canvas");
  document.createElement("div").appendChild(canvas);
  const frame = vi.fn();
  return { frame, stop: startLoop(canvas, frame, still) };
}

describe("startLoop", () => {
  it("queues nothing offscreen and resumes without a time jump", () => {
    const { frame } = setup();
    flush(); flush();
    onScreen(false);
    expect(queue.size).toBe(0);
    now += 60_000;
    onScreen(true);
    onScreen(true); // a repeat notice must not start a second loop
    expect(queue.size).toBe(1);
    flush();
    expect(frame).toHaveBeenCalledTimes(3);
    const t = frame.mock.calls.map((c) => c[0]);
    expect(t[0]).toBeGreaterThan(0);
    expect(t[2] - t[1]).toBe(16);
  });

  it("clamps a long stall", () => {
    const { frame } = setup();
    flush(); flush(9000);
    expect(frame.mock.calls[1][0] - frame.mock.calls[0][0]).toBe(64);
  });

  it("draws a still under reduced motion, again after a resize, and follows live changes", () => {
    reduced = true;
    const { frame } = setup(5);
    expect(queue.size).toBe(0);
    onResize();
    expect(frame).toHaveBeenCalledTimes(5);
    onResize();
    expect(frame).toHaveBeenCalledTimes(10);
    reduced = false; onPref!();
    expect(queue.size).toBe(1);
    reduced = true; onPref!();
    expect(queue.size).toBe(0);
  });

  it("cleans up", () => {
    const { stop } = setup();
    stop();
    expect(queue.size).toBe(0);
    expect(disconnect).toHaveBeenCalledTimes(2);
    expect(onPref).toBeNull();
  });

  it("is the only frame loop components use", () => {
    const src = import.meta.glob("../components/**/use*.ts", { query: "?raw", import: "default", eager: true });
    expect(Object.keys(src).length).toBeGreaterThan(50);
    expect(Object.keys(src).filter((f) => /requestAnimationFrame/.test(src[f] as string))).toEqual([]);
  });
});

it("Confetti reports completion under reduced motion", () => {
  reduced = true;
  const onComplete = vi.fn();
  const { rerender } = render(<Confetti trigger={false} onComplete={onComplete} />);
  expect(onComplete).not.toHaveBeenCalled();
  rerender(<Confetti trigger onComplete={onComplete} />);
  expect(onComplete).toHaveBeenCalledTimes(1);
});
