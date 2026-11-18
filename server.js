const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/api/brief", (req, res) => {
  res.json({ date: "2026-11-16", summary: "Hello, markets!" });
});

app.get("/api/health", (req, res)=>{
    res.json({"status": "ok"});
});

app.use(express.static("public"));

app.listen(PORT, () => {
  console.log("Running on http://localhost:" + PORT);
});