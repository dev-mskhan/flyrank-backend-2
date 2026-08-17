const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.json({ name: "Task API", version: "1.0" });
});

app.listen(PORT, () => {
  console.log(`Task API listening at http://localhost:${PORT}`);
});

module.exports = app;
