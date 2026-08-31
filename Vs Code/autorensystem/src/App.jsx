import { useState, useEffect } from "react";
import Header from "./components/Header";
import ArticleList from "./components/ArticleList";
import ArticleForm from "./components/ArticleForm";

const API_URL = "http://localhost:3001/api/articles";

function App() {
  const [articles, setArticles] = useState([]);
  const [view, setView] = useState("overview");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Beim Programmstart alle Artikel vom Server laden
  useEffect(() => {
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then((data) => {
        setArticles(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fehler beim Laden:", err);
        setError("Artikel konnten nicht geladen werden. Läuft der API-Server?");
        setLoading(false);
      });
  }, []); // leeres Array = nur einmal beim ersten Rendern ausführen

  function handleNewArticle() {
    setView("new");
  }

  function handleEditArticle(id) {
    setEditingId(id);
    setView("edit");
  }

  function handleCancel() {
    setView("overview");
    setEditingId(null);
  }

  function handleSaveNew(newData) {
    fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newData),
    })
      .then((res) => res.json())
      .then((createdArticle) => {
        setArticles([...articles, createdArticle]);
        setView("overview");
      })
      .catch((err) => console.error("Fehler beim Speichern:", err));
  }

  function handleSaveEdit(updatedData) {
    fetch(`${API_URL}/${editingId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedData),
    })
      .then((res) => res.json())
      .then((updatedArticle) => {
        setArticles(
          articles.map((article) =>
            article.id === editingId ? updatedArticle : article
          )
        );
        setView("overview");
        setEditingId(null);
      })
      .catch((err) => console.error("Fehler beim Speichern:", err));
  }

  const editingArticle = articles.find((a) => a.id === editingId);

  if (loading) return <p>Lade Artikel...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="app">
      <Header onNewArticle={handleNewArticle} />

      {view === "overview" && (
        <ArticleList articles={articles} onEdit={handleEditArticle} />
      )}

      {view === "new" && (
        <ArticleForm onSave={handleSaveNew} onCancel={handleCancel} />
      )}

      {view === "edit" && editingArticle && (
        <ArticleForm
          article={editingArticle}
          onSave={handleSaveEdit}
          onCancel={handleCancel}
        />
      )}
    </div>
  );
}

export default App;