import { useMemo, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import styles from './Testimonials.module.css';
import { testimonials, industries } from '../../data/siteData';

export default function Testimonials() {
  const [activeIndustry, setActiveIndustry] = useState('All');
  const [emblaRef] = useEmblaCarousel({ loop: false });

  const filtered = useMemo(
    () => (activeIndustry === 'All' ? testimonials : testimonials.filter((item) => item.industry === activeIndustry)),
    [activeIndustry]
  );

  return (
    <main className={styles.page}>
      <section className={styles.header}>
        <span>Testimonials</span>
        <h1>What enterprise leaders say about our AI delivery.</h1>
      </section>

      <div className={styles.filterRow}>
        <button
          className={activeIndustry === 'All' ? styles.activeFilter : ''}
          onClick={() => setActiveIndustry('All')}
        >
          All
        </button>
        {industries.map((industry) => (
          <button
            key={industry}
            className={activeIndustry === industry ? styles.activeFilter : ''}
            onClick={() => setActiveIndustry(industry)}
          >
            {industry}
          </button>
        ))}
      </div>

      <div className={styles.carousel} ref={emblaRef}>
        <div className={styles.emblaContainer}>
          {filtered.slice(0, 4).map((testimonial) => (
            <article key={testimonial.id} className={styles.emblaSlide}>
              <p>“{testimonial.quote}”</p>
              <div className={styles.meta}>
                <img src={testimonial.photo} alt={testimonial.name} />
                <div>
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.role}, {testimonial.company}</span>
                </div>
                <div className={styles.rating}>{testimonial.rating} ★</div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <section className={styles.grid}>
        {filtered.map((testimonial) => (
          <article key={testimonial.id} className={styles.card}>
            <p>“{testimonial.quote}”</p>
            <div className={styles.meta}>
              <img src={testimonial.photo} alt={testimonial.name} />
              <div>
                <strong>{testimonial.name}</strong>
                <span>{testimonial.role}, {testimonial.company}</span>
              </div>
              <div className={styles.rating}>{testimonial.rating} ★</div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
