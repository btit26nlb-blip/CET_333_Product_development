import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { products, services, testimonials } from '../../data/siteData';
import styles from './Home.module.css';

export default function Home() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <span className={styles.overline}>Enterprise AI for modern leaders</span>
          <h1>Accelerate intelligent operations with trusted AI systems.</h1>
          <p>
            Adera helps organizations move from pilots to enterprise-scale AI with secure products, analytics, and operating models.
          </p>
          <div className={styles.ctaRow}>
            <a href="/contact" className={styles.primaryButton}>Start your AI plan</a>
            <a href="/about" className={styles.secondaryButton}>Why Adera?</a>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <div className={styles.heroCard}>
            <div className={styles.heroMetric}>98%</div>
            <p>of clients report faster decision cycles after our AI launch.</p>
          </div>
        </div>
      </section>

      <section className={styles.previewGrid}>
        <div className={styles.previewCard}>
          <div className={styles.cardTitle}>Strategy</div>
          <p>Align AI initiatives with measurable business outcomes and governance.</p>
        </div>
        <div className={styles.previewCard}>
          <div className={styles.cardTitle}>Products</div>
          <p>Build secure AI products ready for enterprise deployment.</p>
        </div>
        <div className={styles.previewCard}>
          <div className={styles.cardTitle}>Operations</div>
          <p>Enable teams with automation, monitoring, and systems thinking.</p>
        </div>
      </section>

      <section className={styles.sectionBlock}>
        <div className={styles.sectionHeader}>
          <span>What we do</span>
          <h2>Delivering AI solutions for complex enterprise needs.</h2>
        </div>
        <div className={styles.serviceGrid}>
          {services.slice(0, 4).map((service) => (
            <motion.article key={service.id} className={styles.serviceCard} whileHover={{ y: -4 }}>
              <div className={styles.serviceIcon}>{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className={styles.productPreview}>
        <div className={styles.sectionHeader}>
          <span>Products</span>
          <h2>Operational tools designed for enterprise teams.</h2>
        </div>
        <div className={styles.productGrid}>
          {products.map((product) => (
            <article key={product.id} className={styles.productCard}>
              <img src={product.image} alt={product.name} />
              <div>
                <div className={styles.productName}>{product.name}</div>
                <p>{product.tagline}</p>
                <div className={styles.featureRow}>
                  {product.tags.slice(0, 3).map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.testimonialPreview}>
        <div className={styles.sectionHeader}>
          <span>Client impact</span>
          <h2>Real outcomes from trusted partnerships.</h2>
        </div>
        <div className={styles.testimonialGrid}>
          {testimonials.map((testimonial) => (
            <article key={testimonial.id} className={styles.testimonialCard}>
              <p>“{testimonial.quote}”</p>
              <div className={styles.clientMeta}>
                <div>
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.role}, {testimonial.company}</span>
                </div>
                <div className={styles.rating}>{testimonial.rating} ★</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div>
          <h2>Ready to scale AI across your enterprise?</h2>
          <p>Talk to our team about a tailored roadmap, secure architecture, and production-ready launch plan.</p>
        </div>
        <a href="/contact" className={styles.secondaryButton}>Schedule a consultation</a>
      </section>
    </main>
  );
}
