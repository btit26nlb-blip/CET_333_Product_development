import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Zap, Shield, BarChart3, Users } from 'lucide-react';
import { products, services, testimonials } from '../../data/siteData';
import { HeroSection, Section, SectionContainer, SectionHeader, Grid, Card } from '../../components/ProfessionalSections';
import styles from './HomeProfessional.module.css';

export default function HomeProfessional() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <main>
      <HeroSection>
        <SectionContainer>
          <motion.div className={styles.heroContent} variants={containerVariants} initial="hidden" animate="visible">
            <motion.span className={styles.heroOverline} variants={itemVariants}>
              Enterprise AI for modern leaders
            </motion.span>
            <motion.h1 className={styles.heroTitle} variants={itemVariants}>
              Accelerate intelligent operations with trusted AI systems.
            </motion.h1>
            <motion.p className={styles.heroDescription} variants={itemVariants}>
              Adera helps organizations move from pilots to enterprise-scale AI with secure products, analytics, and operating models.
            </motion.p>
            <motion.div className={styles.heroCTA} variants={itemVariants}>
              <a href="/contact" className={styles.primaryButton}>
                Start your AI plan
                <ArrowRight size={20} />
              </a>
              <a href="/about" className={styles.secondaryButton}>
                Why Adera?
              </a>
            </motion.div>

            <motion.div className={styles.heroMetrics} variants={itemVariants}>
              <div className={styles.metric}>
                <div className={styles.metricValue}>98%</div>
                <p>Faster decision cycles</p>
              </div>
              <div className={styles.metric}>
                <div className={styles.metricValue}>500+</div>
                <p>Enterprise clients</p>
              </div>
              <div className={styles.metric}>
                <div className={styles.metricValue}>24/7</div>
                <p>Support available</p>
              </div>
            </motion.div>
          </motion.div>
        </SectionContainer>
      </HeroSection>

      <Section className={styles.featuresSection}>
        <SectionContainer>
          <SectionHeader
            subtitle="Key Features"
            title="What makes Adera different"
            description="Enterprise-grade AI solutions with security, scalability, and support built-in"
          />
          <Grid cols={3}>
            <Card>
              <div className={styles.featureIcon}>
                <Zap size={32} />
              </div>
              <h3>Lightning Fast</h3>
              <p>Deploy AI solutions in weeks, not months. Our platform enables rapid prototyping and scaling.</p>
            </Card>
            <Card>
              <div className={styles.featureIcon}>
                <Shield size={32} />
              </div>
              <h3>Enterprise Security</h3>
              <p>Bank-level security, compliance, and governance controls for peace of mind.</p>
            </Card>
            <Card>
              <div className={styles.featureIcon}>
                <BarChart3 size={32} />
              </div>
              <h3>Measurable Results</h3>
              <p>Track ROI with advanced analytics and reporting tools.</p>
            </Card>
          </Grid>
        </SectionContainer>
      </Section>

      <Section className={styles.servicesSection}>
        <SectionContainer>
          <SectionHeader
            subtitle="What we do"
            title="Delivering AI solutions for complex enterprise needs"
            description="Comprehensive services tailored to your organization's goals"
          />
          <Grid cols={2}>
            {services.slice(0, 4).map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card>
                  <div className={styles.serviceIcon}>{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  {service.features && (
                    <ul className={styles.featureList}>
                      {service.features.slice(0, 3).map((feature) => (
                        <li key={feature}>
                          <CheckCircle2 size={16} />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  )}
                </Card>
              </motion.div>
            ))}
          </Grid>
        </SectionContainer>
      </Section>

      <Section className={styles.productsSection}>
        <SectionContainer>
          <SectionHeader
            subtitle="Products"
            title="Operational tools designed for enterprise teams"
            description="Ready-to-deploy solutions for your business needs"
          />
          <Grid cols={3}>
            {products.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className={styles.productCard}>
                  <div className={styles.productImageWrapper}>
                    <img src={product.image} alt={product.name} />
                  </div>
                  <h3>{product.name}</h3>
                  <p className={styles.tagline}>{product.tagline}</p>
                  <div className={styles.tags}>
                    {product.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className={styles.tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a href="/products" className={styles.learnMore}>
                    Learn more <ArrowRight size={16} />
                  </a>
                </Card>
              </motion.div>
            ))}
          </Grid>
        </SectionContainer>
      </Section>

      <Section className={styles.testimonialsSection}>
        <SectionContainer>
          <SectionHeader
            subtitle="Client impact"
            title="Real outcomes from trusted partnerships"
            description="See what our clients are achieving with Adera"
          />
          <Grid cols={3}>
            {testimonials.map((testimonial, idx) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className={styles.testimonialCard}>
                  <div className={styles.stars}>
                    {'★'.repeat(testimonial.rating)}
                    {'☆'.repeat(5 - testimonial.rating)}
                  </div>
                  <p className={styles.quote}>"{testimonial.quote}"</p>
                  <div className={styles.clientInfo}>
                    <div>
                      <strong>{testimonial.name}</strong>
                      <p>{testimonial.role}</p>
                      <span>{testimonial.company}</span>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </Grid>
        </SectionContainer>
      </Section>

      <Section className={styles.ctaSection}>
        <SectionContainer>
          <div className={styles.ctaContent}>
            <h2>Ready to transform your operations?</h2>
            <p>Start your AI journey with Adera today</p>
            <a href="/contact" className={styles.ctaButton}>
              Schedule a demo
              <ArrowRight size={20} />
            </a>
          </div>
        </SectionContainer>
      </Section>
    </main>
  );
}
