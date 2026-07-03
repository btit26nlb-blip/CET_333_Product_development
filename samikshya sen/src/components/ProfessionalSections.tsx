import { ReactNode } from 'react';
import styles from './ProfessionalSections.module.css';

interface SectionProps {
  children: ReactNode;
  className?: string;
}

export function HeroSection({ children, className = '' }: SectionProps) {
  return (
    <section className={`${styles.heroSection} ${className}`}>
      {children}
    </section>
  );
}

export function Section({ children, className = '' }: SectionProps) {
  return (
    <section className={`${styles.section} ${className}`}>
      {children}
    </section>
  );
}

export function SectionContainer({ children, className = '' }: SectionProps) {
  return (
    <div className={`${styles.sectionContainer} ${className}`}>
      {children}
    </div>
  );
}

export function SectionHeader({ title, subtitle, description }: { title: string; subtitle?: string; description?: string }) {
  return (
    <div className={styles.sectionHeader}>
      {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
      <h2 className={styles.title}>{title}</h2>
      {description && <p className={styles.description}>{description}</p>}
    </div>
  );
}

export function Grid({ children, cols = 3, className = '' }: { children: ReactNode; cols?: number; className?: string }) {
  return (
    <div className={`${styles.grid} ${styles[`cols${cols}`]} ${className}`}>
      {children}
    </div>
  );
}

export function Card({ children, className = '', hover = true }: { children: ReactNode; className?: string; hover?: boolean }) {
  return (
    <div className={`${styles.card} ${hover ? styles.cardHover : ''} ${className}`}>
      {children}
    </div>
  );
}
