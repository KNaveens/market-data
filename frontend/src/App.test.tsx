import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, test, vi } from "vitest";
import App from "./App";
import { sampleQuote } from "./test/sampleQuote";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("App", () => {
  test("shows loading, then the quote", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => sampleQuote,
      }),
    );

    render(<App />);

    expect(screen.getByText("Loading...")).toBeInTheDocument();
    expect(
      await screen.findByRole("heading", { name: "IBM" }),
    ).toBeInTheDocument();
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
