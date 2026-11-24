import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { BriefView } from "./BriefView";

describe("BriefView", () => {
  test("shows a loading message", () => {
    render(<BriefView state={{ status: "loading" }} />);

    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  test("shows an alert on error", () => {
    render(<BriefView state={{ status: "error", error: new Error("boom") }} />);

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Couldn't load the brief.",
    );
  });

  test("shows the brief on success", () => {
    render(
      <BriefView
        state={{
          status: "success",
          data: { date: "2026-11-16", summary: "Hello, markets!" },
        }}
      />,
    );

    expect(screen.getByText("Hello, markets!")).toBeInTheDocument();
  });
});
