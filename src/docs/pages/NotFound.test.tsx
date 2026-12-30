import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { it, expect, vi } from "vitest";
import { DocsApp } from "../DocsApp";

vi.mock("../boot", () => ({ dismissBoot: () => {} })); // jsdom has no document.fonts

it("shows a way home on an unknown URL", async () => {
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={["/nope-404"]}><DocsApp /></MemoryRouter>
    </HelmetProvider>
  );
  expect(await screen.findByRole("heading", { name: "Page not found" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Go to the homepage" })).toHaveAttribute("href", "/");
});
