import { readdirSync, readFileSync } from "node:fs";
import { fireEvent, render, screen } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it, vi } from "vitest";
import { SCENES, sceneCode, type Scene } from "../scenes";
import { KoiPondPage } from "../pages/components/KoiPondPage";
import { aiPrompt } from "./AskAI";

const docsUrl = "https://example.com/components/koi-pond.md";

function openKoi(search = "") {
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[`/components/koi-pond${search}`]}>
        <KoiPondPage />
      </MemoryRouter>
    </HelmetProvider>,
  );
}
const linkPrompt = (name: string) => new URL(screen.getByRole("link", { name }).getAttribute("href")!).searchParams.get("q")!;

afterEach(() => vi.unstubAllGlobals());

it("every playground snippet imports its own component, which names it in the prompt", () => {
  const dir = "src/docs/pages/components";
  for (const file of readdirSync(dir)) {
    const src = readFileSync(`${dir}/${file}`, "utf8");
    expect(src.match(/import \{ (\w+) \} from 'own-the-canvas'/)?.[1], file).toBe(src.match(/title="([^"]+)"/)?.[1]);
  }
});

it("the prompt follows the chosen scene and the current settings", () => {
  openKoi();
  expect(linkPrompt("Ask Claude")).toContain("Add the KoiPond canvas effect");
  expect(linkPrompt("Ask Claude")).toContain("/components/koi-pond.md");

  fireEvent.click(screen.getByRole("button", { name: "Hero" }));
  fireEvent.change(screen.getAllByRole("combobox")[0], { target: { value: "neon" } });
  const prompt = linkPrompt("Ask ChatGPT");
  expect(prompt).toContain('Add a "Hero" section');
  expect(prompt).toContain("export function Hero()");
  expect(prompt).toContain('preset="neon"');
  expect(prompt).toBe(linkPrompt("Ask Claude"));
});

it("copies the same prompt, and says so when copying is blocked", async () => {
  const writeText = vi.fn().mockResolvedValueOnce(undefined).mockRejectedValueOnce(new Error("denied"));
  vi.stubGlobal("navigator", { ...navigator, clipboard: { writeText } });
  openKoi("?scene=card");
  fireEvent.click(screen.getByRole("button", { name: "Copy AI prompt" }));
  expect(await screen.findByText("Copied")).toBeTruthy();
  expect(writeText).toHaveBeenCalledWith(linkPrompt("Ask Claude"));
  fireEvent.click(screen.getByText("Copied"));
  expect(await screen.findByText("Copy failed")).toBeTruthy();
});

it("scene prompts stay short enough to send as a link", () => {
  for (const [name, scenes] of Object.entries(SCENES)) {
    for (const scene of scenes as Scene[]) {
      const effect = `<${name}\n${'  someProp="#ffffff"\n'.repeat(18)}/>`;
      const code = sceneCode(scene, name, effect, { solid: true, action: name === "Confetti" });
      const length = encodeURIComponent(aiPrompt({ name, docsUrl, code, scene: scene.label })).length;
      expect(length, `${name} ${scene.id}`).toBeLessThan(12000);
    }
  }
});
