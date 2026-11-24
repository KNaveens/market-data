const express = require("express");
const path = require("path");

const app = express();

app.get("/api/brief", (req, res) => {
  res.json({ date: "2026-11-16", summary: "Hello, markets!" });
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

module.exports = app;
