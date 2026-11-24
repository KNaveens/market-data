const request = require("supertest");
const app = require("../src/app");

describe("GET /api/health", () => {
  test("returns 200 and status ok", async () => {
    const res = await request(app).get("/api/health");

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: "ok" });
  });

  test("responds with JSON", async () => {
    const res = await request(app).get("/api/health");

    expect(res.headers["content-type"]).toMatch(/json/);
  });
});

describe("GET /api/brief", () => {
  test("returns 200 with a date and a summary", async () => {
    const res = await request(app).get("/api/brief");

    expect(res.status).toBe(200);
    expect(res.body).toEqual(
      expect.objectContaining({
        date: expect.any(String),
        summary: expect.any(String),
      }),
    );
  });

  test("date is formatted YYYY-MM-DD", async () => {
    const res = await request(app).get("/api/brief");

    expect(res.body.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});

describe("unknown routes", () => {
  test("return 404", async () => {
    const res = await request(app).get("/api/does-not-exist");

    expect(res.status).toBe(404);
  });
});
