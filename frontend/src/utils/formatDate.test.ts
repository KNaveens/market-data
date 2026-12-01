import { describe, expect, test } from "vitest";
import { formatDate } from "./formatDate";

describe("formatDate", () => {
  test("formats YYYY-MM-DD as MM/DD/YYYY", () => {
    expect(formatDate("2026-11-30")).toBe("11/30/2026");
  });

  test("does not shift the day across time zones", () => {
    expect(formatDate("2026-01-01")).toBe("01/01/2026");
  });

  test("returns unexpected input unchanged", () => {
    expect(formatDate("not a date")).toBe("not a date");
  });
});
