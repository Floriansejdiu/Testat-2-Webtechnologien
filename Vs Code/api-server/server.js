const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3001;
const DATA_FILE = path.join(__dirname, "articles.json");

app.use(cors());          // erlaubt Zugriffe von anderen Origins (Blog, React)
app.use(express.json());  // erlaubt das Lesen von JSON im Request-Body

function readArticles() {
  const data = fs.readFileSync(DATA_FILE, "utf-8");
  return JSON.parse(data);
}

function writeArticles(articles) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(articles, null, 2), "utf-8");
}

// Alle Artikel holen
app.get("/api/articles", (req, res) => {
  res.json(readArticles());
});

// Einen einzelnen Artikel holen
app.get("/api/articles/:id", (req, res) => {
  const articles = readArticles();
  const article = articles.find((a) => a.id === parseInt(req.params.id));
  if (!article) return res.status(404).json({ error: "Artikel nicht gefunden" });
  res.json(article);
});

// Neuen Artikel anlegen
app.post("/api/articles", (req, res) => {
  const { headline, text } = req.body;
  if (!headline || !text) {
    return res.status(400).json({ error: "Titel und Text sind erforderlich" });
  }
  const articles = readArticles();
  const nextId = articles.length > 0 ? Math.max(...articles.map((a) => a.id)) + 1 : 1;
  const newArticle = { id: nextId, headline, text };
  articles.push(newArticle);
  writeArticles(articles);
  res.status(201).json(newArticle);
});

// Bestehenden Artikel bearbeiten
app.put("/api/articles/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { headline, text } = req.body;
  const articles = readArticles();
  const index = articles.findIndex((a) => a.id === id);
  if (index === -1) return res.status(404).json({ error: "Artikel nicht gefunden" });
  articles[index] = { ...articles[index], headline, text };
  writeArticles(articles);
  res.json(articles[index]);
});

app.listen(PORT, () => {
  console.log(`API-Server läuft auf http://localhost:${PORT}`);
});