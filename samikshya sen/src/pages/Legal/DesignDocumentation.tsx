import styles from './Legal.module.css';

export default function DesignDocumentation() {
  return (
    <main className={styles.page}>
      <h1>Design Documentation</h1>
      <section>
        <h2>Visual system</h2>
        <p>We use a clean, enterprise-friendly palette with white surfaces, slate backgrounds, and blue accents for interaction states.</p>
      </section>
      <section>
        <h2>Typography</h2>
        <p>Plus Jakarta Sans is used across headings, body text, and interactive elements to keep the tone modern and readable.</p>
      </section>
      <section>
        <h2>Component behavior</h2>
        <p>Buttons, cards, forms, and navigation use subtle shadows, smooth transitions, and accessible spacing.</p>
      </section>
    </main>
  );
}
