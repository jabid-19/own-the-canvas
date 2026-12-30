import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, it, expect } from "vitest";
import { HelmetProvider } from "react-helmet-async";
import { Home } from "./Home";

function Wrapper() {
  return (
    <HelmetProvider>
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    </HelmetProvider>
  );
}

describe("Home", () => {
  it("renders hero heading", () => {
    render(<Wrapper />);
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  });

  it("renders 68 component cards", () => {
    render(<Wrapper />);
    const cards = screen.getAllByTestId("component-card");
    expect(cards).toHaveLength(68);
  });

  it("renders install command", () => {
    render(<Wrapper />);
    expect(screen.getAllByText(/npm install own-the-canvas/i).length).toBeGreaterThan(0);
  });

  // Scoped to the hero: role queries over all 68 cards are slow enough to time out.
  const hero = (container: HTMLElement) => within(container.querySelector<HTMLElement>(".hero")!);

  it("has Get Started link", () => {
    const { container } = render(<Wrapper />);
    expect(hero(container).getByRole("link", { name: /get started/i })).toBeInTheDocument();
  });

  it("links to the component grid", () => {
    const { container } = render(<Wrapper />);
    expect(hero(container).getByRole("link", { name: /see the collection/i })).toBeInTheDocument();
  });

  it("finds a component from a typed mood", async () => {
    render(<Wrapper />);
    fireEvent.change(screen.getByLabelText(/i want something/i), { target: { value: "halloween" } });
    await waitFor(() => expect(document.querySelector(".moods-name")).toHaveTextContent("SpiderWeb"));
  });

  it("explains when a mood matches nothing", async () => {
    render(<Wrapper />);
    fireEvent.change(screen.getByLabelText(/i want something/i), { target: { value: "zzzzqqq" } });
    expect(await screen.findByText(/no match yet/i)).toBeInTheDocument();
  });
});
