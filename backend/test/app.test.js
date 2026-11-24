const request = require("supertest");

jest.mock("../src/marketData", () => ({ getQuote: jest.fn() }));
const { getQuote } = require("../src/marketData");
const app = require("../src/app");

beforeEach(() => {
  getQuote.mockReset();
  jest.spyOn(console, "error").mockImplementation(() => {});
});

describe("GET /api/health", () => {
  test("returns 200 and status ok", async () => {
    const res = await request(app).get("/api/health");

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: "ok" });
  });
});

describe("GET /api/brief", () => {
  const quote = {
    symbol: "IBM",
    price: 235.53,
    change: 2.53,
    changePercent: 1.0858,
    date: "2026-11-24",
  };

  test("returns the quote for the default symbol", async () => {
    getQuote.mockResolvedValue(quote);

    const res = await request(app).get("/api/brief");

    expect(res.status).toBe(200);
    expect(res.body).toEqual(quote);
    expect(getQuote).toHaveBeenCalledWith("IBM");
  });

  test("passes the symbol query param through", async () => {
    getQuote.mockResolvedValue({ ...quote, symbol: "AAPL" });

    await request(app).get("/api/brief?symbol=AAPL");

    expect(getQuote).toHaveBeenCalledWith("AAPL");
  });

  test("rejects an invalid symbol with 400", async () => {
    const res = await request(app).get("/api/brief?symbol=bad;symbol");

    expect(res.status).toBe(400);
    expect(getQuote).not.toHaveBeenCalled();
  });

  test("returns 502 when the upstream fails", async () => {
    getQuote.mockRejectedValue(new Error("boom"));

    const res = await request(app).get("/api/brief");

    expect(res.status).toBe(502);
    expect(res.body).toEqual({ error: "Could not fetch market data" });
  });
});

describe("unknown routes", () => {
  test("return 404", async () => {
    const res = await request(app).get("/api/does-not-exist");

    expect(res.status).toBe(404);
  });
});
