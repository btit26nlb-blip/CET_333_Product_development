import { useMemo, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Articles.module.css';
import { articles } from '../../data/siteData';

const categories = Array.from(new Set(articles.map((article) => article.category)));

export default function Articles() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [articlesList, setArticlesList] = useState(articles);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch('/api/articles');
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) setArticlesList(data);
        }
      } catch (err) {
        console.error('Error fetching articles from API', err);
      }
    };
    load();
  }, []);
  const navigate = useNavigate();

  const filtered = useMemo(() => {
    return articlesList.filter((article) => {
      const matchesSearch = [article.title, article.excerpt || article.description || '', article.author || '']
        .some((value) => value.toLowerCase().includes(search.toLowerCase()));
      const matchesCategory = category === 'All' || article.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [search, category, articlesList]);

  return (
    <main className={styles.page}>
      <section className={styles.header}>
        <span>Articles</span>
        <h1>Insights on enterprise AI strategy, governance, and operations.</h1>
      </section>

      <div className={styles.controls}>
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search articles"
        />
        <select value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="All">All categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <section className={styles.grid}>
        {filtered.map((article) => (
          <article key={article.id} className={styles.card} onClick={() => navigate(`/articles/${article.id}`)}>
            <img src={article.image} alt={article.title} />
            <div className={styles.cardBody}>
              <span>{article.category}</span>
              <h2>{article.title}</h2>
              <p>{article.excerpt}</p>
              <div className={styles.meta}>
                <span>{article.author}</span>
                <span>{article.date} · {article.readTime}</span>
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
