// Regression: ISSUE-001, ISSUE-002, ISSUE-008: backgroundColor="transparent" painted white
// Found by /qa on 2026-12-30
// Report: .gstack/qa-reports/qa-report-own-the-canvas-2026-12-30.md
import { describe, it, expect, vi } from "vitest";
import { render } from "@testing-library/react";
import type { ComponentType } from "react";
import { useFrameHarness } from "../docs/test-frame-harness";
import { Ferrofluid } from "./Ferrofluid";
import { WatercolorBloom } from "./WatercolorBloom";
import { GrassField } from "./GrassField";
import { KelpForest } from "./KelpForest";
import { Moths } from "./Moths";
import { SnowDrift } from "./SnowDrift";
import { TornadoVortex } from "./TornadoVortex";

describe("transparent background never fades to white", () => {
  const h = useFrameHarness();

  /** Records gradient stops, path fill colors, and each fillRect with the composite mode it ran under. */
  function record() {
    const makeContext = vi.mocked(HTMLCanvasElement.prototype.getContext).getMockImplementation()!;
    const linear: string[] = [];
    const radial: string[] = [];
    const fills: { onscreen: boolean; op: string; style: unknown }[] = [];
    const paints: unknown[] = [];
    const contexts = new Map<HTMLCanvasElement, CanvasRenderingContext2D>();
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(function (this: HTMLCanvasElement) {
      if (contexts.has(this)) return contexts.get(this) as never;
      const ctx = makeContext.call(this, "2d") as unknown as CanvasRenderingContext2D;
      contexts.set(this, ctx);
      ctx.globalCompositeOperation = "source-over";
      const into = (list: string[]) => () => ({ addColorStop: (_at: number, color: string) => { list.push(color); } });
      ctx.createLinearGradient = into(linear) as never;
      ctx.createRadialGradient = into(radial) as never;
      ctx.fill = (() => { if (typeof ctx.fillStyle === "string") paints.push(ctx.fillStyle); }) as never;
      ctx.fillRect = () => { fills.push({ onscreen: this.isConnected, op: ctx.globalCompositeOperation, style: ctx.fillStyle }); };
      return ctx as never;
    });
    return { linear, radial, fills, paints };
  }

  it("Ferrofluid skips the reflection fade, which has no color to fade into", () => {
    const { linear } = record();
    render(<Ferrofluid backgroundColor="transparent" />);
    h.flush(3);
    expect(linear).toEqual([]);
  });

  it("Ferrofluid still fades the reflection into a solid background", () => {
    const { linear } = record();
    render(<Ferrofluid backgroundColor="#102030" />);
    h.flush(1);
    expect(linear).toEqual(["rgba(16,32,48,0)", "rgba(16,32,48,1)"]);
  });

  it.each([
    ["transparent", "destination-out"],
    ["#102030", "source-over"],
  ])("WatercolorBloom on %s fades old washes with %s", (backgroundColor, op) => {
    const { fills } = record();
    render(<WatercolorBloom backgroundColor={backgroundColor} fadeSpeed={0.02} autoBloom={false} />);
    h.flush(3);
    const fades = fills.filter((f) => !f.onscreen && String(f.style).startsWith("rgba("));
    expect(fades.map((f) => f.op)).toEqual([op, op, op]);
  });

  it.each<[string, ComponentType<Record<string, unknown>>]>([
    ["GrassField", GrassField as never],
    ["KelpForest", KelpForest as never],
    ["Moths", Moths as never],
    ["SnowDrift", SnowDrift as never],
    ["TornadoVortex", TornadoVortex as never],
  ])("%s hazes toward black, not white", (_name, Effect) => {
    const colorsOn = (backgroundColor: string) => {
      let seed = 1;
      vi.spyOn(Math, "random").mockImplementation(() => (seed = (seed * 16807) % 2147483647) / 2147483647);
      const { linear, radial, paints } = record();
      const { unmount } = render(<Effect backgroundColor={backgroundColor} />);
      h.flush(2);
      unmount();
      return [...new Set([...linear, ...radial, ...paints])].sort();
    };
    const onBlack = colorsOn("#000000");
    expect(onBlack.length).toBeGreaterThan(0);
    expect(colorsOn("transparent")).toEqual(onBlack);
    expect(colorsOn("#ffffff")).not.toEqual(onBlack);
  });
});
