import { fireEvent, render, screen } from "@testing-library/react";
import Lenis from "lenis";
import { Link, MemoryRouter } from "react-router-dom";
import { describe, it, expect, vi } from "vitest";
import { Layout } from "./Layout";

function Wrapper({ children }: { children: React.ReactNode }) {
  return <MemoryRouter>{children}</MemoryRouter>;
}

describe("Layout", () => {
  it("renders sidebar", () => {
    render(
      <Wrapper>
        <Layout>
          <div>content</div>
        </Layout>
      </Wrapper>
    );
    expect(screen.getByRole("navigation", { name: /docs navigation/i })).toBeInTheDocument();
  });

  it("renders children in main content area", () => {
    render(
      <Wrapper>
        <Layout>
          <div>hello world</div>
        </Layout>
      </Wrapper>
    );
    expect(screen.getByText("hello world")).toBeInTheDocument();
  });

  it("renders logo", () => {
    render(
      <Wrapper>
        <Layout>
          <div />
        </Layout>
      </Wrapper>
    );
    expect(screen.getAllByText(/own-the-canvas/i).length).toBeGreaterThan(0);
  });

  it("scrolls to a #section every time its link is clicked", () => {
    const scrollTo = vi.spyOn(Lenis.prototype, "scrollTo").mockImplementation(() => {});
    render(<Wrapper><Layout><Link to="#there">go</Link><h2 id="there">There</h2></Layout></Wrapper>);
    // test-setup's rAF only records callbacks; the glide is the newest one the click queued.
    const clickAndCountGlides = () => {
      vi.mocked(requestAnimationFrame).mockClear();
      fireEvent.click(screen.getByText("go"));
      vi.mocked(requestAnimationFrame).mock.lastCall?.[0](0);
      return scrollTo.mock.calls.filter(([to]) => to === screen.getByText("There")).length;
    };
    expect(clickAndCountGlides()).toBe(1);
    expect(clickAndCountGlides()).toBe(2);
    scrollTo.mockRestore();
  });
});
