function ArticleCard({ article, onEdit }) {
  return (
    <div className="article-card">
      <h3>{article.headline}</h3>
      <p>{article.text}</p>
      <button onClick={() => onEdit(article.id)}>Bearbeiten</button>
    </div>
  );
}

export default ArticleCard;