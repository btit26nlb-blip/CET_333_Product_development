import { Link } from 'react-router-dom';
import { Linkedin, Twitter, Github } from 'lucide-react';
import { quickLinks, resourceLinks, legalLinks } from '../../data/siteData';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        <div className={styles.column}>
          <div className={styles.brand}>Adera AI Solutions</div>
          <p>Empowering enterprise teams with trusted AI systems for modern operations.</p>
          <div className={styles.contact}>contact@adera.ai</div>
          <div className={styles.contact}>(415) 939-2228</div>
          <div className={styles.contact}>1201 Mission Street, San Francisco, CA</div>
          <div className={styles.socials}>
            <a href="#" aria-label="LinkedIn"><Linkedin size={18} /></a>
            <a href="#" aria-label="Twitter"><Twitter size={18} /></a>
            <a href="#" aria-label="GitHub"><Github size={18} /></a>
          </div>
        </div>
        <div className={styles.column}>
          <div className={styles.heading}>Quick Links</div>
          {quickLinks.map((link) => (
            <Link key={link.path} to={link.path} className={styles.link}>{link.label}</Link>
          ))}
        </div>
        <div className={styles.column}>
          <div className={styles.heading}>Resources</div>
          {resourceLinks.map((link) => (
            <Link key={link.path} to={link.path} className={styles.link}>{link.label}</Link>
          ))}
        </div>
        <div className={styles.column}>
          <div className={styles.heading}>Legal</div>
          {legalLinks.map((link) => (
            <Link key={link.path} to={link.path} className={styles.link}>{link.label}</Link>
          ))}
        </div>
      </div>
      <div className={styles.bottomBar}>
        <span>© 2026 Adera AI Solutions. All rights reserved.</span>
        <div>
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms-of-service">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
