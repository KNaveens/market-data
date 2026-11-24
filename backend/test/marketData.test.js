const { getQuote, normalizeQuote } = require("../src/marketData");

const raw = {
  "Global Quote": {
    "01. symbol": "IBM",
    "02. open": "232.3950",
    "03. high": "235.8650",
    "04. low": "231.5950",
    "05. price": "235.5300",
    "06. volume": "3200252",
    "07. latest trading day": "2026-11-24",
    "08. previous close": "233.0000",
    "09. change": "2.5300",
    "10. change percent": "1.0858%",
  },
};

afterEach(() => {
  jest.restoreAllMocks();
});

describe("normalizeQuote", () => {
  test("maps Alpha Vantage keys to numbers", () => {
    expect(normalizeQuote(raw)).toEqual({
      symbol: "IBM",
      open: 232.395,
      high: 235.865,
      low: 231.595,
      price: 235.53,
      volume: 3200252,
      date: "2026-11-24",
      previousClose: 233,
      change: 2.53,
      changePercent: 1.0858,
    });
  });

  test("throws when the quote is empty", () => {
    expect(() => normalizeQuote({ "Global Quote": {} })).toThrow();
    expect(() => normalizeQuote({ Information: "rate limit" })).toThrow();
  });
});

describe("getQuote", () => {
  test("fetches and normalizes", async () => {
    const fetchMock = jest
      .spyOn(global, "fetch")
      .mockResolvedValue({ ok: true, json: async () => raw });

    const quote = await getQuote("IBM");

    expect(quote.symbol).toBe("IBM");
    expect(fetchMock.mock.calls[0][0]).toContain("symbol=IBM");
  });

  test("throws on an upstream HTTP error", async () => {
    jest.spyOn(global, "fetch").mockResolvedValue({ ok: false, status: 503 });

    await expect(getQuote("IBM")).rejects.toThrow("Upstream HTTP 503");
  });
});
