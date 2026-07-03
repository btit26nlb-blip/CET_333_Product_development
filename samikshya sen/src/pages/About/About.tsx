import styles from './About.module.css';
import { team } from '../../data/siteData';

export default function About() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div>
          <span>About Adera</span>
          <h1>We design AI systems that align with enterprise strategy and risk controls.</h1>
          <p>
            Adera was founded to help organizations build trusted AI capabilities that scale across operations, products, and people.
          </p>
        </div>
      </section>

      <section className={styles.sectionBlock}>
        <div className={styles.splitGrid}>
          <div>
            <h2>Our mission</h2>
            <p>To enable large organizations to adopt AI with clarity, speed, and measurable business outcomes.</p>
          </div>
          <div>
            <h2>Our vision</h2>
            <p>An enterprise landscape where AI decisions are transparent, accountable, and integrated into everyday workflows.</p>
          </div>
          <div>
            <h2>Core values</h2>
            <ul>
              <li>Strategic insight</li>
              <li>Operational trust</li>
              <li>Collaborative delivery</li>
              <li>Responsible innovation</li>
            </ul>
          </div>
        </div>
      </section>

      <section className={styles.teamSection}>
        <span>Leadership</span>
        <h2>The team guiding AI transformation.</h2>
        <div className={styles.teamGrid}>
          {team.map((member) => (
            <article key={member.id} className={styles.teamCard}>
              <img src={member.photo} alt={member.name} />
              <div>
                <strong>{member.name}</strong>
                <p>{member.title}</p>
                <span>{member.specialty}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.timelineSection}>
        <span>History</span>
        <h2>Adera’s journey in enterprise AI.</h2>
        <ol className={styles.timeline}>
          <li>
            <strong>2021</strong>
            <p>Founded to deliver AI strategy and analytics for enterprise teams.</p>
          </li>
          <li>
            <strong>2022</strong>
            <p>Expanded into operational AI products and governance frameworks.</p>
          </li>
          <li>
            <strong>2024</strong>
            <p>Launched our flagship AI intelligence suite for cross-functional teams.</p>
          </li>
          <li>
            <strong>2026</strong>
            <p>Serving clients across finance, healthcare, energy, and retail.</p>
          </li>
        </ol>
      </section>
    </main>
  );
}
