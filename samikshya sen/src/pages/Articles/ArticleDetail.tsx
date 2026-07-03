import { useParams, useNavigate } from 'react-router-dom';
import { articles } from '../../data/siteData';
import styles from './ArticleDetail.module.css';

export default function ArticleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const article = articles.find((item) => item.id === id);

  if (!article) {
    return (
      <main className={styles.page}>
        <section className={styles.notFound}>
          <h1>Article not found</h1>
          <button onClick={() => navigate('/articles')}>Back to articles</button>
        </section>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <section className={styles.header}>
        <span>{article.category}</span>
        <h1>{article.title}</h1>
        <div className={styles.meta}>{article.author} · {article.date} · {article.readTime}</div>
      </section>
      <img className={styles.cover} src={article.image} alt={article.title} />
      <article className={styles.content}>
        <p>{article.content}</p>
      </article>
    </main>
  );
}
