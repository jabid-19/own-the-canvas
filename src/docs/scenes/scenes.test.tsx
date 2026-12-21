import ts from "typescript";
import { render, screen, fireEvent, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { expect, it } from "vitest";
import { SCENES, type Scene, type SceneSet } from ".";
import goodFor from "../goodFor.json";

const modules = import.meta.glob<Record<string, () => JSX.Element>>("../pages/components/*Page.tsx", { eager: true });
const PAGES = Object.fromEntries(
  Object.entries(modules).map(([file, m]) => {
    const page = file.match(/(\w+)\.tsx$/)![1];
    return [page.replace(/Page$/, ""), m[page]];
  }),
) as Record<SceneSet, () => JSX.Element>;
const NAMES = Object.keys(PAGES) as SceneSet[];

it("every component page has scenes and good-for lines", () => {
  expect(Object.keys(SCENES).sort()).toEqual([...NAMES].sort());
  expect(Object.keys(goodFor).sort()).toEqual([...NAMES].sort());
});

function open(name: SceneSet, search = "") {
  const Page = PAGES[name];
  const { container } = render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[`/components/x${search}`]}>
        <Page />
      </MemoryRouter>
    </HelmetProvider>,
  );
  return {
    pick: (label: string) =>
      fireEvent.click(within(screen.getByRole("group", { name: "Preview scene" })).getByRole("button", { name: label })),
    code: () => [...container.querySelectorAll(".codeblock-pre code > div")].map((d) => d.textContent).join("\n"),
    canvas: () => container.querySelector(".pg-window canvas"),
    window: () => container.querySelector(".pg-window")!,
  };
}

// One render per component, walked through all its scenes, to keep 68 pages affordable.
it.each(NAMES)("%s: every scene shows, with valid paste-ready code", (name) => {
  const page = open(name);
  const first = page.canvas();
  let fullBleed = true;

  for (const scene of SCENES[name] as Scene[]) {
    page.pick(scene.label);
    const tabs = within(screen.getByRole("group", { name: "Preview scene" })).getAllByRole("button");
    expect(tabs.filter((t) => t.getAttribute("aria-pressed") === "true").map((t) => t.textContent!.trim())).toEqual([scene.label]);
    if (scene.copy) expect(page.window().textContent).toContain(scene.copy.title);

    const code = page.code();
    const { diagnostics } = ts.transpileModule(code, {
      reportDiagnostics: true,
      fileName: "x.tsx",
      compilerOptions: { jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2020 },
    });
    expect(diagnostics, scene.id).toEqual([]);
    expect(code).toContain(`<${name}\n`);
    // no scene prop may leak into the snippet, and no empty element from missing words
    expect(code).not.toMatch(/SceneProps|onAction|veil|: (ink|paper)\b|\{(children|solid|title|text|cta)\}/);
    expect(code).not.toMatch(/<(h\d|p|button)\b[^>]*><\//);

    // Layouts that nest the effect (Card, BookCover) resize it and start fresh; the rest keep the canvas
    fullBleed &&= /^ {6}\{children\}/m.test(scene.source);
    if (fullBleed) expect(page.canvas(), scene.id).toBe(first);
  }

  const section = screen.getByRole("region", { name: "Good for" });
  expect(within(section).getAllByRole("listitem")).toHaveLength(3);
  expect(section.textContent).not.toContain("`");
});

it("opens a linked scene and keeps it after Reset", () => {
  const page = open("KoiPond", "?scene=hero");
  expect(page.code()).toContain("export function Hero()");
  fireEvent.click(screen.getByRole("button", { name: /Reset/ }));
  expect(page.code()).toContain("export function Hero()");
});

it("drops data-otc-solid from preview and code when collide is off", () => {
  const page = open("SnowDrift", "?scene=winter-shop");
  expect(page.window().querySelectorAll("[data-otc-solid]")).toHaveLength(3);
  expect(page.code()).toContain("data-otc-solid");
  const row = screen.getByText("Pile on element (collide)").parentElement!;
  fireEvent.click(within(row).getByRole("switch"));
  expect(page.window().querySelectorAll("[data-otc-solid]")).toHaveLength(0);
  expect(page.code()).not.toContain("data-otc-solid");
});

it("wires the Confetti button in code, and leaves only that scene interactive", () => {
  const confetti = open("Confetti", "?scene=order-placed");
  expect(confetti.code()).toContain("onClick={fire}");
  expect(confetti.code()).toContain("const [trigger, setTrigger]");
  expect(confetti.window().querySelector("[inert]")).toBeNull();
});

it("makes mock controls inert, but never the canvas, and undoes it", () => {
  const page = open("DragonCursor", "?scene=game-menu");
  const menuItem = within(page.window() as HTMLElement).getByText("Continue");
  expect(menuItem.closest("[inert]")).not.toBeNull();
  expect(page.canvas()!.closest("[inert]")).toBeNull();
  page.pick("Effect only");
  expect(page.window().querySelector("[inert]")).toBeNull();
});
