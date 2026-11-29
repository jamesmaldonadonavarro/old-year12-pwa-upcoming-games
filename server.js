const express = require("express");
const Database = require("better-sqlite3");
const app = express();
const db = new Database("games.db");

app.use(express.json());
app.use(express.static("public")); // serves your HTML/CSS/JS

// READ: search games (parameterized query prevents SQL injection)
app.get("/api/games", (req, res) => {
  const search = `%${req.query.q || ""}%`;
  const rows = db
    .prepare("SELECT * FROM games WHERE title LIKE ? ORDER BY title")
    .all(search);
  res.json(rows);
});

// CREATE: add a game
app.post("/api/games", (req, res) => {
  const {
    title,
    genre,
    developer,
    platform,
    releaseDate,
    retailPrice,
    budgetEstimate,
  } = req.body;
  if (!title) return res.status(400).json({ error: "Title required" });
  const result = db
    .prepare(
      "INSERT INTO games (title, genre, developer, platform, releaseDate, retailPrice, budgetEstimate) VALUES (?, ?, ?, ?, ?, ?, ?)",
    )
    .run(
      title,
      genre,
      developer,
      platform,
      releaseDate,
      retailPrice,
      budgetEstimate,
    );
  res.status(201).json({
    id: result.lastInsertRowid,
    title,
    genre,
    developer,
    platform,
    releaseDate,
    retailPrice,
    budgetEstimate,
  });
});

app.listen(5000, () => console.log("http://localhost:5000"));
