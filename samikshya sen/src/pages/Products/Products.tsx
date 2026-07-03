import styles from './Products.module.css';
import { products } from '../../data/siteData';

export default function Products() {
  return (
    <main className={styles.page}>
      <section className={styles.header}>
        <span>Products</span>
        <h1>AI platforms built for enterprise speed, security, and scale.</h1>
        <p>Explore our product suite designed to accelerate insights and automate decisions.</p>
      </section>

      <section className={styles.grid}>
        {products.map((product) => (
          <article key={product.id} className={styles.card}>
            <img src={product.image} alt={product.name} />
            <div className={styles.cardBody}>
              <div className={styles.rating}>★ {product.rating.toFixed(1)}</div>
              <h2>{product.name}</h2>
              <p>{product.tagline}</p>
              <div className={styles.tags}>
                {product.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
