import { useState } from "react";

function ArticleForm({ article, onSave, onCancel }) {
  const [headline, setHeadline] = useState(article ? article.headline : "");
  const [text, setText] = useState(article ? article.text : "");
  const isEditMode = Boolean(article);

  function handleSubmit(event) {
    event.preventDefault();
    if (!headline.trim() || !text.trim()) {
      return;
    }
    onSave({ headline, text });
  }

  return (
    <section className="article-form">
      <h2>{isEditMode ? "Artikel bearbeiten" : "Neuer Artikel hinzufügen"}</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="headline">Titel:</label>
        <input
          id="headline"
          type="text"
          value={headline}
          onChange={(e) => setHeadline(e.target.value)}
          placeholder="Titel eingeben..."
        />

        <label htmlFor="text">Text:</label>
        <textarea
          id="text"
          rows="6"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Artikeltext eingeben..."
        />

        <div className="form-actions">
          <button type="submit">Speichern</button>
          <button type="button" onClick={onCancel}>Abbrechen</button>
        </div>
      </form>
    </section>
  );
}

export default ArticleForm;