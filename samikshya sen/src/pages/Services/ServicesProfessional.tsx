import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { services } from '../../data/siteData';
import { HeroSection, Section, SectionContainer, SectionHeader, Grid, Card } from '../../components/ProfessionalSections';
import styles from './ServicesProfessional.module.css';

export default function ServicesProfessional() {
  const processSteps = [
    { num: '1', title: 'Assess', desc: 'Understand strategy, data readiness, and governance requirements.' },
    { num: '2', title: 'Design', desc: 'Define architecture, product experience, and operating model.' },
    { num: '3', title: 'Build', desc: 'Develop secure AI systems with transparent testing and monitoring.' },
    { num: '4', title: 'Deploy', desc: 'Launch with automation, training, and support for adoption.' },
  ];

  return (
    <main>
      <HeroSection>
        <SectionContainer>
          <motion.div className={styles.heroContent} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className={styles.heroLabel}>Services</span>
            <h1 className={styles.heroTitle}>Comprehensive AI programs for enterprise transformation.</h1>
            <p className={styles.heroDescription}>
              Our services are designed to deliver value at every stage of the AI lifecycle.
            </p>
          </motion.div>
        </SectionContainer>
      </HeroSection>

      <Section>
        <SectionContainer>
          <SectionHeader
            subtitle="Core Services"
            title="Solutions tailored to your needs"
            description="End-to-end AI services from strategy to deployment"
          />
          <Grid cols={2}>
            {services.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card>
                  <div className={styles.serviceIcon}>{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p className={styles.description}>{service.description}</p>
                  {service.features && (
                    <ul className={styles.featuresList}>
                      {service.features.map((feature) => (
                        <li key={feature}>
                          <CheckCircle2 size={18} />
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

      <Section className={styles.processSection}>
        <SectionContainer>
          <SectionHeader
            subtitle="How we deliver"
            title="A collaborative, staged delivery process"
            description="Proven methodology for enterprise AI success"
          />
          <Grid cols={4}>
            {processSteps.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className={styles.processStep}>
                  <div className={styles.stepNumber}>{step.num}</div>
                  <h4>{step.title}</h4>
                  <p>{step.desc}</p>
                  {idx < processSteps.length - 1 && <div className={styles.stepArrow}>→</div>}
                </div>
              </motion.div>
            ))}
          </Grid>
        </SectionContainer>
      </Section>

      <Section className={styles.benefitsSection}>
        <SectionContainer>
          <SectionHeader
            subtitle="Why choose adera"
            title="Industry-leading benefits"
            description="What our clients achieve with our services"
          />
          <Grid cols={3}>
            <Card>
              <div className={styles.benefitIcon}>📊</div>
              <h3>Measurable ROI</h3>
              <p>Track clear metrics and realize 3x average ROI within the first year of implementation.</p>
            </Card>
            <Card>
              <div className={styles.benefitIcon}>🛡️</div>
              <h3>Secure & Compliant</h3>
              <p>Enterprise-grade security with full compliance to SOC 2, ISO 27001, and regulatory requirements.</p>
            </Card>
            <Card>
              <div className={styles.benefitIcon}>🚀</div>
              <h3>Rapid Deployment</h3>
              <p>Move from concept to production in weeks, not months, with our accelerated delivery model.</p>
            </Card>
            <Card>
              <div className={styles.benefitIcon}>👥</div>
              <h3>Expert Team</h3>
              <p>Access to specialists with 15+ years of AI implementation experience across industries.</p>
            </Card>
            <Card>
              <div className={styles.benefitIcon}>⏰</div>
              <h3>24/7 Support</h3>
              <p>Dedicated support team available round the clock to ensure optimal performance and results.</p>
            </Card>
            <Card>
              <div className={styles.benefitIcon}>🔄</div>
              <h3>Continuous Improvement</h3>
              <p>Ongoing optimization and enhancement to maximize value from your AI investments.</p>
            </Card>
          </Grid>
        </SectionContainer>
      </Section>

      <Section className={styles.ctaSection}>
        <SectionContainer>
          <div className={styles.ctaContent}>
            <h2>Ready to get started?</h2>
            <p>Let's discuss how our services can transform your organization</p>
            <a href="/contact" className={styles.ctaButton}>
              Schedule a consultation
              <ArrowRight size={20} />
            </a>
          </div>
        </SectionContainer>
      </Section>
    </main>
  );
}
