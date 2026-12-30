import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";
import { ComponentCard } from "./ComponentCard";

describe("ComponentCard preview", () => {
  beforeEach(() => {
    render(<MemoryRouter><ComponentCard name="Cat" description="" path="/components/cat" accent="#fff" preview={<i data-testid="art" />} /></MemoryRouter>);
  });

  it("starts on the first tap and stops on the second", async () => {
    const user = userEvent.setup();
    const button = screen.getByRole("button");
    const tap = () => user.pointer({ keys: "[TouchA]", target: button });
    fireEvent.mouseOver(button); // browsers emulate this before a tap's click
    await tap();
    expect(screen.getByTestId("art")).toBeInTheDocument();
    await tap();
    expect(screen.queryByTestId("art")).toBeNull();
  });

  it("plays while a mouse is over the card", async () => {
    const user = userEvent.setup();
    const card = screen.getByTestId("component-card");
    await user.hover(card);
    expect(screen.getByTestId("art")).toBeInTheDocument();
    await user.unhover(card);
    expect(screen.queryByTestId("art")).toBeNull();
  });
});
