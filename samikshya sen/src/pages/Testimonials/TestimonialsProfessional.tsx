import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import styles from './TestimonialsProfessional.module.css';
import { testimonials, industries } from '../../data/siteData';
import { SectionContainer } from '../../components/ProfessionalSections';

export default function TestimonialsProfessional() {
  const [activeIndustry, setActiveIndustry] = useState('All');

  const filtered = useMemo(
    () => (activeIndustry === 'All' ? testimonials : testimonials.filter((item) => item.industry === activeIndustry)),
    [activeIndustry]
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <main className={styles.page}>
      <SectionContainer>
        <div className={styles.stats}>
          <motion.div
            className={styles.statsHeader}
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>Why Leading Enterprises Choose Us</h2>
            <p>Our proven track record speaks for itself. We've transformed operations across industries with enterprise-grade AI solutions and exceptional service.</p>
          </motion.div>

          <div className={styles.statsBoxes}>
            <motion.div
              className={styles.statBox}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className={styles.statNumber}>500+</div>
              <div className={styles.statLabel}>Enterprise Clients</div>
            </motion.div>
            <motion.div
              className={styles.statBox}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className={styles.statNumber}>4.9★</div>
              <div className={styles.statLabel}>Average Rating</div>
            </motion.div>
            <motion.div
              className={styles.statBox}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className={styles.statNumber}>95%</div>
              <div className={styles.statLabel}>Satisfaction Rate</div>
            </motion.div>
            <motion.div
              className={styles.statBox}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className={styles.statNumber}>24/7</div>
              <div className={styles.statLabel}>Support Team</div>
            </motion.div>
          </div>
        </div>
      </SectionContainer>

      <section className={styles.filterSection}>
        <SectionContainer>
          <h2 className={styles.filterTitle}>Filter by Industry</h2>
          <div className={styles.filterRow}>
            <motion.button
              className={`${styles.filterButton} ${activeIndustry === 'All' ? styles.activeFilter : ''}`}
              onClick={() => setActiveIndustry('All')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              All
            </motion.button>
            {industries.map((industry) => (
              <motion.button
                key={industry}
                className={`${styles.filterButton} ${activeIndustry === industry ? styles.activeFilter : ''}`}
                onClick={() => setActiveIndustry(industry)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {industry}
              </motion.button>
            ))}
          </div>
        </SectionContainer>
      </section>

      <SectionContainer>
        <motion.div
          className={styles.testimonialGrid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {filtered.map((testimonial, index) => (
            <motion.article
              key={testimonial.id}
              className={styles.testimonialCard}
              variants={itemVariants}
              whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
            >
              <div className={styles.quoteIcon}>❝</div>
              
              <p className={styles.quote}>{testimonial.quote}</p>

              <div className={styles.ratingSection}>
                <div className={styles.stars}>
                  {'★'.repeat(Math.floor(testimonial.rating))}
                  {testimonial.rating % 1 !== 0 && '½'}
                </div>
                <span className={styles.ratingNumber}>{testimonial.rating}</span>
              </div>

              <div className={styles.divider}></div>

              <div className={styles.clientInfo}>
                <img src={testimonial.photo} alt={testimonial.name} className={styles.photo} />
                <div className={styles.clientDetails}>
                  <strong className={styles.clientName}>{testimonial.name}</strong>
                  <span className={styles.clientRole}>{testimonial.role}</span>
                  <span className={styles.clientCompany}>{testimonial.company}</span>
                </div>
              </div>

              <div className={styles.industryTag}>{testimonial.industry}</div>
            </motion.article>
          ))}
        </motion.div>
      </SectionContainer>

      <section className={styles.ctaSection}>
        <SectionContainer>
          <motion.div
            className={styles.ctaContent}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>Ready to Transform Your Enterprise?</h2>
            <p>Join hundreds of leading companies that trust Adera for AI innovation</p>
            <motion.button
              className={styles.ctaButton}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Start Your Journey
            </motion.button>
          </motion.div>
        </SectionContainer>
      </section>
    </main>
  );
}
