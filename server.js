const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const SCORES_FILE = path.join(__dirname, "scores.json");

app.use(express.json());
app.use(express.static(__dirname));

function readScores() {
  if (!fs.existsSync(SCORES_FILE)) {
    fs.writeFileSync(SCORES_FILE, "[]", "utf8");
  }
  return JSON.parse(fs.readFileSync(SCORES_FILE, "utf8"));
}

function writeScores(scores) {
  fs.writeFileSync(SCORES_FILE, JSON.stringify(scores, null, 2), "utf8");
}

app.get("/api/scores", (_req, res) => {
  res.json(readScores());
});

app.post("/api/scores", (req, res) => {
  const { name, score, total, percent, date } = req.body;
  if (!name || typeof score !== "number" || typeof total !== "number") {
    return res.status(400).json({ error: "Datos inválidos" });
  }

  const record = {
    name: String(name).trim().slice(0, 60),
    score,
    total,
    percent: Number(percent) || 0,
    date: date ? String(date) : new Date().toISOString()
  };

  const scores = readScores();
  scores.unshift(record);
  writeScores(scores.slice(0, 200));

  res.status(201).json(record);
});

app.listen(PORT, () => {
  console.log(`Examen de IA corriendo en http://localhost:${PORT}`);
});