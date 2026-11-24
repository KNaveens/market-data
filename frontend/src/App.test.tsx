import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, test, vi } from "vitest";
import App from "./App";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("App", () => {
  test("shows loading, then the brief", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ date: "2026-11-16", summary: "Hello, markets!" }),
      }),
    );

    render(<App />);

    expect(screen.getByText("Loading...")).toBeInTheDocument();
    expect(await screen.findByText("Hello, markets!")).toBeInTheDocument();
  });

  test("shows an error when the API returns a 500", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false, status: 500 }),
    );

    render(<App />);

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Couldn't load the brief.",
    );
  });

  test("shows an error when the network fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));

    render(<App />);

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Couldn't load the brief.",
    );
  });
});
