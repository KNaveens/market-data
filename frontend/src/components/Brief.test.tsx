import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { Brief } from "./Brief";

describe("Brief", () => {
  test("shows the date and summary", () => {
    render(<Brief date="2026-11-16" summary="Hello, markets!" />);

    expect(screen.getByText("2026-11-16")).toBeInTheDocument();
    expect(screen.getByText("Hello, markets!")).toBeInTheDocument();
  });

  test("renders server text as text, not HTML", () => {
    const evil = "<img src=x onerror=alert(1)>";
    render(<Brief date="2026-11-16" summary={evil} />);

    expect(screen.getByText(evil)).toBeInTheDocument();
    expect(document.querySelector("img")).toBeNull();
  });
});
