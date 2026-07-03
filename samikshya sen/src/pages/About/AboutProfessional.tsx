import { motion } from 'framer-motion';
import { CheckCircle2, Users, Target, Zap } from 'lucide-react';
import { team } from '../../data/siteData';
import { HeroSection, Section, SectionContainer, SectionHeader, Grid, Card } from '../../components/ProfessionalSections';
import styles from './AboutProfessional.module.css';

export default function AboutProfessional() {
  return (
    <main>
      <HeroSection>
        <SectionContainer>
          <motion.div className={styles.heroContent} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className={styles.heroLabel}>About Adera</span>
            <h1 className={styles.heroTitle}>We design AI systems that align with enterprise strategy and risk controls.</h1>
            <p className={styles.heroDescription}>
              Founded to help organizations build trusted AI capabilities that scale across operations, products, and people.
            </p>
          </motion.div>
        </SectionContainer>
      </HeroSection>

      <Section>
        <SectionContainer>
          <SectionHeader
            subtitle="Our Foundation"
            title="Mission, Vision & Values"
            description="What drives us forward"
          />
          <Grid cols={3}>
            <Card>
              <Target size={40} className={styles.cardIcon} />
              <h3>Our Mission</h3>
              <p>To enable large organizations to adopt AI with clarity, speed, and measurable business outcomes.</p>
            </Card>
            <Card>
              <Zap size={40} className={styles.cardIcon} />
              <h3>Our Vision</h3>
              <p>An enterprise landscape where AI decisions are transparent, accountable, and integrated into everyday workflows.</p>
            </Card>
            <Card>
              <Users size={40} className={styles.cardIcon} />
              <h3>Our Values</h3>
              <ul className={styles.valuesList}>
                <li>Strategic insight</li>
                <li>Operational trust</li>
                <li>Collaborative delivery</li>
                <li>Responsible innovation</li>
              </ul>
            </Card>
          </Grid>
        </SectionContainer>
      </Section>

      <Section className={styles.whyChooseSection}>
        <SectionContainer>
          <SectionHeader
            subtitle="Why Choose Adera"
            title="What sets us apart"
            description="Industry-leading expertise and proven results"
          />
          <Grid cols={2}>
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <Card>
                <CheckCircle2 size={32} className={styles.checkIcon} />
                <h3>Enterprise Experience</h3>
                <p>15+ years of delivering AI solutions to Fortune 500 companies and government agencies.</p>
              </Card>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <Card>
                <CheckCircle2 size={32} className={styles.checkIcon} />
                <h3>Security First</h3>
                <p>Enterprise-grade security certifications including SOC 2, ISO 27001, and HIPAA compliance.</p>
              </Card>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <Card>
                <CheckCircle2 size={32} className={styles.checkIcon} />
                <h3>Proven ROI</h3>
                <p>Average 300% ROI within first year for our enterprise clients with measurable KPIs.</p>
              </Card>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <Card>
                <CheckCircle2 size={32} className={styles.checkIcon} />
                <h3>24/7 Support</h3>
                <p>Dedicated support team available round the clock to ensure your AI systems run smoothly.</p>
              </Card>
            </motion.div>
          </Grid>
        </SectionContainer>
      </Section>

      <Section className={styles.teamSection}>
        <SectionContainer>
          <SectionHeader
            subtitle="Leadership"
            title="Meet our team"
            description="Experienced professionals guiding AI transformation"
          />
          <Grid cols={4}>
            {team.map((member, idx) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
              >
                <Card className={styles.teamCard}>
                  <div className={styles.teamPhoto}>
                    <img src={member.photo} alt={member.name} />
                  </div>
                  <h4>{member.name}</h4>
                  <p className={styles.title}>{member.title}</p>
                  <span className={styles.specialty}>{member.specialty}</span>
                </Card>
              </motion.div>
            ))}
          </Grid>
        </SectionContainer>
      </Section>

      <Section className={styles.statsSection}>
        <SectionContainer>
          <Grid cols={4}>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div className={styles.statBox}>
                <div className={styles.statNumber}>500+</div>
                <p>Enterprise Clients</p>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <div className={styles.statBox}>
                <div className={styles.statNumber}>98%</div>
                <p>Client Satisfaction</p>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              <div className={styles.statBox}>
                <div className={styles.statNumber}>15+</div>
                <p>Years in Business</p>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
              <div className={styles.statBox}>
                <div className={styles.statNumber}>24/7</div>
                <p>Global Support</p>
              </div>
            </motion.div>
          </Grid>
        </SectionContainer>
      </Section>
    </main>
  );
}
