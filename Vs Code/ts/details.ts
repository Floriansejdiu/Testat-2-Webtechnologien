(function () {
  interface Artikel {
    Titel: string;
    Text: string;
  }

  const ARTIKEL_URL = "https://raw.githubusercontent.com/ZbWWebTech/WT2/main/Aufgabenstellungen/Kapitel_2.1/artikel.json";
  const titelEl = document.getElementById("artikel-titel") as HTMLElement;
  const textEl = document.getElementById("artikel-text") as HTMLElement;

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

  const index: string = window.location.search.substring(1);
  const gecached: string | null = sessionStorage.getItem("artikelListe");

  if (gecached) {
    zeigeArtikel(parseArtikelListe(JSON.parse(gecached)));
  } else {
    fetch(ARTIKEL_URL)
      .then((res: Response) => res.json())
      .then((rohdaten: unknown) => {
        const artikel: Artikel[] = parseArtikelListe(rohdaten);
        sessionStorage.setItem("artikelListe", JSON.stringify(artikel));
        zeigeArtikel(artikel);
      })
      .catch((err: unknown) => {
        console.error("Fehler beim Laden:", err);
        titelEl.textContent = "Artikel konnte nicht geladen werden.";
      });
  }

  function zeigeArtikel(artikel: Artikel[]): void {
    const i: number = parseInt(index, 10);
    const gewaehlter: Artikel | undefined = artikel[i];

    if (!gewaehlter) {
      titelEl.textContent = "Artikel nicht gefunden.";
      return;
    }

    titelEl.textContent = gewaehlter.Titel;
    textEl.textContent = gewaehlter.Text;
  }
})();