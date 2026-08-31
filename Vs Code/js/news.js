const API_URL = "http://localhost:3001/api/articles";
const newsList = document.getElementById("news-list");

fetch(API_URL)
  .then((response) => {
    if (!response.ok) throw new Error("HTTP " + response.status);
    return response.json();
  })
  .then((artikel) => {
    renderArtikel(artikel);
  })
  .catch((err) => {
    console.error("Fehler beim Laden der Artikel:", err);
    newsList.insertAdjacentHTML("beforeend", "<p>Artikel konnten nicht geladen werden. Läuft der API-Server?</p>");
  });

function renderArtikel(artikel) {
  artikel.forEach((item) => {
    const el = document.createElement("article");
    el.className = "news-item";
    el.dataset.id = item.id;
    el.innerHTML = `
      <h3>${item.headline}</h3>
      <p>${item.text.substring(0, 60)}... <a class="read-more" href="details.html?${item.id}">Mehr Lesen...</a></p>
    `;
    newsList.appendChild(el);
  });
}

newsList.addEventListener("click", (event) => {
  const link = event.target.closest(".read-more");
  if (!link) return;
  event.preventDefault();
  const id = event.target.closest(".news-item").dataset.id;
  window.location.assign(`details.html?${id}`);
});