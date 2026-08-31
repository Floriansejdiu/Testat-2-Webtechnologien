function Header({ onNewArticle }) {
  return (
    <header className="site-header">
      <h1>Autorensystem – Artikelübersicht</h1>
      <button onClick={onNewArticle}>+ Neuer Artikel</button>
    </header>
  );
}

export default Header;