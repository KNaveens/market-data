const express = require("express");
const { getQuote } = require("./marketData");

const app = express();

app.get("/api/brief", async (req, res) => {
  const symbol = req.query.symbol || "IBM";
  if (!/^[A-Za-z.\-]{1,10}$/.test(symbol)) {
    return res.status(400).json({ error: "Invalid symbol" });
  }
  try {
    res.json(await getQuote(symbol));
  } catch (err) {
    console.error(err.message);
    res.status(502).json({ error: "Could not fetch market data" });
  }
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

module.exports = app;
