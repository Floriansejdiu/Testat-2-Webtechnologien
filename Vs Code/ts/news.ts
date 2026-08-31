(function () {
  interface Artikel {
    Titel: string;
    Text: string;
  }

  const ARTIKEL_URL = "https://raw.githubusercontent.com/ZbWWebTech/WT2/main/Aufgabenstellungen/Kapitel_2.1/artikel.json";
  const newsList = document.getElementById("news-list") as HTMLElement;

  function istArtikel(obj: unknown): obj is Artikel {
    if (typeof obj !== "object" || obj === null) return false;
    const kandidat = obj as Record<string, unknown>;
    return typeof kandidat.Titel === "string" && typeof kandidat.Text === "string";
  }

  function parseArtikelListe(data: unknown): Artikel[] {
    if (!Array.isArray(data)) {
      throw new Error("Antwort ist kein Array");
    }
    return data.filter(istArtikel);
  }

  fetch(ARTIKEL_URL)
    .then((response: Response) => {
      if (!response.ok) throw new Error("HTTP " + response.status);
      return response.json();
    })
    .then((rohdaten: unknown) => {
      const artikel: Artikel[] = parseArtikelListe(rohdaten);
      sessionStorage.setItem("artikelListe", JSON.stringify(artikel));
      renderArtikel(artikel);
    })
    .catch((err: unknown) => {
      console.error("Fehler beim Laden der Artikel:", err);
      newsList.insertAdjacentHTML("beforeend", "<p>Artikel konnten nicht geladen werden.</p>");
    });

  function renderArtikel(artikel: Artikel[]): void {
    artikel.forEach((item: Artikel, index: number) => {
      const el = document.createElement("article");
      el.className = "news-item";
      el.dataset.index = index.toString();
      el.innerHTML = `
        <h3>${item.Titel}</h3>
        <p>${item.Text.substring(0, 60)}... <a class="read-more" href="details.html?${index}">Mehr Lesen...</a></p>
      `;
      newsList.appendChild(el);
    });
  }

  newsList.addEventListener("click", (event: MouseEvent) => {
    const target = event.target as HTMLElement;
    const link = target.closest(".read-more");
    if (!link) return;
    event.preventDefault();
    const artikelItem = target.closest(".news-item") as HTMLElement;
    const index = artikelItem.dataset.index;
    window.location.assign(`details.html?${index}`);
  });
})();