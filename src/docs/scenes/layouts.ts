/// <reference types="vite/client" />
import type { Copy, Scene, Tone } from "./types";

// Each layout file exports a function named like the file.
const modules = import.meta.glob<Record<string, Scene["render"]>>("./layouts/*.tsx", { eager: true });
const sources = import.meta.glob<string>("./layouts/*.tsx", { eager: true, query: "?raw", import: "default" });

const DARK: Tone = { ink: "#fff", paper: "#111", veil: "rgba(0,0,0,.55)" };
const LIGHT: Tone = { ink: "#1c1917", paper: "#fff", veil: "rgba(255,255,255,.6)" };

const ICONS = {
  Hero: "M3 5h18v14H3zM8 10h8M10 14h4",
  HeroSplit: "M3 5h18v14H3zM12 5v14M15 10h3M15 14h3",
  Card: "M6 3h12v18H6zM6 12h12M9 16h6",
  BreathingTimer: "M12 7v5l3 2M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18z",
  EventInvite: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  NotFound: "M6 3h8l4 4v14H6zM9.5 11.5l5 5M14.5 11.5l-5 5",
  OrderPlaced: "M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2M9.5 14.5l2 2 3.5-4",
  WinterShop: "M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5",
  GameMenu: "M7 8h10a4 4 0 0 1 4 4v2a3 3 0 0 1-5.5 1.6h-7A3 3 0 0 1 3 14v-2a4 4 0 0 1 4-4zM8 10.5v3M6.5 12h3M16 12h.01",
  MusicPlayer: "M9 18V6l10-2v12M9 18a2.5 2.5 0 1 1-5 0a2.5 2.5 0 0 1 5 0zM19 16a2.5 2.5 0 1 1-5 0a2.5 2.5 0 0 1 5 0z",
  LoginForm: "M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3M12 14.5v2",
  Message: "M4 5h16v11H11l-4 4v-4H4zM8 9h8M8 12h5",
  Countdown: "M7 3h10M7 21h10M8 3v4l4 5l4-5V3M8 21v-4l4-5l4 5v4",
  Weather: "M7 15a4 4 0 0 1 .5-8a5 5 0 0 1 9.5 1.5a3.3 3.3 0 0 1 0 6.5zM9 18l-1 2.5M13 18l-1 2.5M17 18l-1 2.5",
  Clock: "M12 7v5l3 2M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18z",
  BookCover: "M6 3h13v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8 3v18M11 8h5",
  Stats: "M4 20h16M7 16v-5M12 16V6M17 16v-8",
  LoadingScreen: "M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8",
  ExhibitLabel: "M4 20h16M4 9l8-5l8 5zM7 12v5M12 12v5M17 12v5",
  Newsletter: "M3 6h18v13H3zM3 7l9 7l9-7",
  ProductPage: "M4 4h8l8 8l-8 8l-8-8zM8 8h.01",
  SiteFooter: "M3 4h18v16H3zM3 15h18M7 17.5h4",
  ArticleHeader: "M4 5h16M4 10h16M4 15h10M4 19h7",
  EmptyState: "M4 13l3-8h10l3 8v6H4zM4 13h5l1 2h4l1-2h5",
  GrillMenu: "M7 3v7M5 3v4a2 2 0 0 0 4 0V3M7 10v11M16 3c-2 2-2 7 0 9v9",
  ProfileHeader: "M12 4a4 4 0 1 0 0 8a4 4 0 0 0 0-8zM4 20a8 6 0 0 1 16 0",
  Lesson: "M2 9l10-5l10 5l-10 5zM6 11.5V16c3 3 9 3 12 0v-4.5",
};

export type LayoutName = keyof typeof ICONS;
/** [title, text, cta] */
type Words = [title: string, text: string, cta: string];

function scene(layout: LayoutName, label: string, words?: Words, light?: boolean): Scene {
  const file = `./layouts/${layout}.tsx`;
  const copy: Copy | undefined = words && { title: words[0], text: words[1], cta: words[2] };
  return {
    id: label.toLowerCase().replace(/\W+/g, "-"),
    label,
    icon: ICONS[layout],
    render: modules[file][layout],
    source: sources[file],
    copy,
    tone: light ? LIGHT : DARK,
  };
}

/**
 * A component's scenes: a hero, a card, and one place that suits this effect in particular.
 * `split` puts the hero text beside the effect, for effects with one subject in the middle.
 * `light` gives dark text on a light patch, for effects with a light background.
 */
export function scenes(set: { hero: Words; card: Words; own: [layout: LayoutName, label: string, words?: Words]; light?: boolean; split?: boolean }) {
  return [
    scene(set.split ? "HeroSplit" : "Hero", "Hero", set.hero, set.light),
    scene("Card", "Card", set.card),
    scene(set.own[0], set.own[1], set.own[2], set.light),
  ];
}
