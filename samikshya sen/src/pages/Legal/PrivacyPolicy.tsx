import styles from './Legal.module.css';

export default function PrivacyPolicy() {
  return (
    <main className={styles.page}>
      <h1>Privacy Policy</h1>
      <p>At Adera AI Solutions, we respect your privacy and handle all personal data with confidentiality.</p>
      <section>
        <h2>Information collection</h2>
        <p>We collect contact information when you submit enquiries or event registrations. We do not sell personal data.</p>
      </section>
      <section>
        <h2>Use of data</h2>
        <p>Data is used to respond to enquiries, manage event signups, and maintain secure operations.</p>
      </section>
      <section>
        <h2>Security</h2>
        <p>We protect information using industry-standard safeguards and limit access to authorized personnel.</p>
      </section>
    </main>
  );
}
