import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { Brief } from "./Brief";
import { sampleQuote } from "../test/sampleQuote";

describe("Brief", () => {
  test("shows the symbol, price and date", () => {
    render(<Brief quote={sampleQuote} />);

    expect(screen.getByRole("heading", { name: "IBM" })).toBeInTheDocument();
    expect(screen.getByText("222.40")).toBeInTheDocument();
    expect(screen.getByText("11/30/2026")).toBeInTheDocument();
  });

  test("renders server text as text, not HTML", () => {
    const evil = "<img src=x onerror=alert(1)>";
    render(<Brief quote={{ ...sampleQuote, symbol: evil }} />);

    expect(screen.getByText(evil)).toBeInTheDocument();
    expect(document.querySelector("img")).toBeNull();
  });
});
