import styles from './Legal.module.css';

export default function Testing() {
  return (
    <main className={styles.page}>
      <h1>Testing Documentation</h1>
      <section>
        <h2>Frontend testing</h2>
        <p>We recommend visual regression and component testing for React pages to ensure layout and interaction quality.</p>
      </section>
      <section>
        <h2>Backend testing</h2>
        <p>The API should be validated for input handling, authorization, and data consistency using unit and integration tests.</p>
      </section>
      <section>
        <h2>Quality practices</h2>
        <p>Automated checks, code reviews, and staging validation support consistent deployments for enterprise clients.</p>
      </section>
    </main>
  );
}
