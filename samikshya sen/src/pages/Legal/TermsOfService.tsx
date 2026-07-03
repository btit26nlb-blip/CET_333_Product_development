import styles from './Legal.module.css';

export default function TermsOfService() {
  return (
    <main className={styles.page}>
      <h1>Terms of Service</h1>
      <section>
        <h2>Acceptance of terms</h2>
        <p>By using the website, you agree to the terms outlined here and the way we process enquiries.</p>
      </section>
      <section>
        <h2>Use of services</h2>
        <p>Our website provides information about AI advisory, products, and events. Engagements are subject to additional agreements.</p>
      </section>
      <section>
        <h2>Limitation of liability</h2>
        <p>Adera AI Solutions is not liable for indirect damages arising from the use of the website or content.</p>
      </section>
    </main>
  );
}
