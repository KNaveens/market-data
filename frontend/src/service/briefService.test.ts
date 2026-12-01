import { afterEach, describe, expect, test, vi } from "vitest";
import { getBrief } from "./briefService";
import { sampleQuote } from "../test/sampleQuote";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("getBrief", () => {
  test("returns parsed JSON on success", async () => {
    const body = sampleQuote;
    const fetchMock = vi
      .fn()
      .mockResolvedValue({ ok: true, json: async () => body });
    vi.stubGlobal("fetch", fetchMock);

    await expect(getBrief()).resolves.toEqual(body);
    expect(fetchMock).toHaveBeenCalledWith("/api/brief");
  });

  test("throws on an HTTP error", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false, status: 500 }),
    );

    await expect(getBrief()).rejects.toThrow("HTTP 500");
  });

  test("rejects when the network fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));

    await expect(getBrief()).rejects.toThrow("offline");
  });
});
