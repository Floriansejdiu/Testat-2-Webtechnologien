import ArticleCard from "./ArticleCard";

function ArticleList({ articles, onEdit }) {
  return (
    <section className="article-list">
      <h2>Alle Artikel</h2>
      {articles.map((article) => (
        <ArticleCard key={article.id} article={article} onEdit={onEdit} />
      ))}
    </section>
  );
}

export default ArticleList;