import styles from './Services.module.css';
import { services } from '../../data/siteData';

export default function Services() {
  return (
    <main className={styles.page}>
      <section className={styles.header}>
        <span>Services</span>
        <h1>Comprehensive AI programs for enterprise transformation.</h1>
        <p>Our services are designed to deliver value at every stage of the AI lifecycle.</p>
      </section>

      <section className={styles.cardsGrid}>
        {services.map((service) => (
          <article key={service.id} className={styles.card}>
            <div className={styles.icon}>{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <ul>
              {service.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className={styles.processSection}>
        <span>How we deliver</span>
        <h2>A collaborative, staged delivery process for enterprise AI.</h2>
        <div className={styles.processGrid}>
          <article>
            <strong>1. Assess</strong>
            <p>Understand strategy, data readiness, and governance requirements.</p>
          </article>
          <article>
            <strong>2. Design</strong>
            <p>Define architecture, product experience, and operating model.</p>
          </article>
          <article>
            <strong>3. Build</strong>
            <p>Develop secure AI systems with transparent testing and monitoring.</p>
          </article>
          <article>
            <strong>4. Deploy</strong>
            <p>Launch with automation, training, and support for adoption.</p>
          </article>
        </div>
      </section>
    </main>
  );
}
