import React, { lazy } from "react";
import { Link } from "react-router-dom";
import { SCENES } from "../scenes";
import type { Scene } from "../scenes";
import { prefersReducedMotion } from "../../runtime/fx";
import { InView } from "./InView";

const IvyGrowth = lazy(() => import("../../components/IvyGrowth").then((m) => ({ default: m.IvyGrowth })));
const Eye = lazy(() => import("../../components/Eye").then((m) => ({ default: m.Eye })));
const FluidSimulation = lazy(() => import("../../components/FluidSimulation").then((m) => ({ default: m.FluidSimulation })));
const Candle = lazy(() => import("../../components/Candle").then((m) => ({ default: m.Candle })));
const ButterflySwarm = lazy(() => import("../../components/ButterflySwarm").then((m) => ({ default: m.ButterflySwarm })));
const Sunflowers = lazy(() => import("../../components/Sunflowers").then((m) => ({ default: m.Sunflowers })));

// Each component's third scene is the one made for it: see scenes/layouts.ts. Ivy borrows the Fireflies invitation.
const TILES: { scene: Scene; name: string; path: string; note: string; effect: React.ReactNode }[] = [
  { scene: SCENES.Fireflies[2], name: "IvyGrowth", path: "/components/ivy-growth", note: "climbs around an invitation", effect: <IvyGrowth collide growthSpeed={2.5} leafSize={13} leafDensity={0.6} /> },
  // Eye keeps moving under reduced motion; Candle holds a still frame.
  prefersReducedMotion()
    ? { scene: SCENES.Candle[2], name: "Candle", path: "/components/candle", note: "lights a book cover", effect: <Candle /> }
    : { scene: SCENES.Eye[2], name: "Eye", path: "/components/eye", note: "makes a book cover look back", effect: <Eye /> },
  { scene: SCENES.FluidSimulation[2], name: "FluidSimulation", path: "/components/fluid-simulation", note: "marbles behind a music player", effect: <FluidSimulation /> },
  // Same swap: ButterflySwarm keeps moving under reduced motion, Sunflowers holds still.
  prefersReducedMotion()
    ? { scene: SCENES.Sunflowers[2], name: "Sunflowers", path: "/components/sunflowers", note: "bloom behind a newsletter signup", effect: <Sunflowers /> }
    : { scene: SCENES.ButterflySwarm[2], name: "ButterflySwarm", path: "/components/butterfly-swarm", note: "flutters around a newsletter signup", effect: <ButterflySwarm butterflyCount={12} /> },
];

/** Demo UI only: `inert` keeps its fake buttons away from the keyboard and screen readers. */
const inert = { inert: "" } as React.HTMLAttributes<HTMLDivElement>;

export default function HomeInUse() {
  return (
    <>
      {TILES.map(({ scene, name, path, note, effect }) => (
        <figure key={name} className="inuse-tile">
          <div className="inuse-frame" {...inert}>
            {scene.render({ ...scene.copy, ...scene.tone, solid: "", children: <InView className="inuse-effect">{effect}</InView> })}
          </div>
          <figcaption><Link to={path}>{name}</Link> {note}</figcaption>
        </figure>
      ))}
    </>
  );
}
