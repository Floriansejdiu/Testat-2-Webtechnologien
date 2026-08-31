const API_URL = "http://localhost:3001/api/articles";
const titelEl = document.getElementById("artikel-titel");
const textEl = document.getElementById("artikel-text");

const id = window.location.search.substring(1);

fetch(`${API_URL}/${id}`)
  .then((res) => {
    if (!res.ok) throw new Error("HTTP " + res.status);
    return res.json();
  })
  .then((artikel) => {
    titelEl.textContent = artikel.headline;
    textEl.textContent = artikel.text;
  })
  .catch((err) => {
    console.error("Fehler beim Laden:", err);
    titelEl.textContent = "Artikel konnte nicht geladen werden.";
  });