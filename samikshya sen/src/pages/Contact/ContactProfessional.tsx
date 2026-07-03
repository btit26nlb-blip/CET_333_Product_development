import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { TextField } from '@mui/material';
import { HeroSection, Section, SectionContainer, SectionHeader, Grid } from '../../components/ProfessionalSections';
import styles from './ContactProfessional.module.css';

interface ContactData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactProfessional() {
  const { control, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactData>();
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = async (data: ContactData) => {
    try {
      const response = await fetch('http://localhost:4000/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        reset();
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 5000);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };

  const contactInfo = [
    { icon: Mail, title: 'Email', value: 'hello@adera.com', href: 'mailto:hello@adera.com' },
    { icon: Phone, title: 'Phone', value: '+1 (555) 123-4567', href: 'tel:+15551234567' },
    { icon: MapPin, title: 'Address', value: 'San Francisco, CA', href: '#' },
  ];

  return (
    <main>
      <HeroSection>
        <SectionContainer>
          <motion.div className={styles.heroContent} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className={styles.heroLabel}>Get in touch</span>
            <h1 className={styles.heroTitle}>Let's talk about your AI journey.</h1>
            <p className={styles.heroDescription}>
              Have questions about our services? Our team is ready to help you transform your business with AI.
            </p>
          </motion.div>
        </SectionContainer>
      </HeroSection>

      <Section>
        <SectionContainer>
          <Grid cols={2} className={styles.contactGrid}>
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className={styles.contactForm}>
                <h2>Send us a message</h2>
                {submitted ? (
                  <motion.div className={styles.successMessage} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                    <CheckCircle2 size={48} />
                    <h3>Thank you!</h3>
                    <p>We've received your message and will get back to you shortly.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
                    <div className={styles.formGroup}>
                      <label htmlFor="name">Full Name</label>
                      <Controller
                        name="name"
                        control={control}
                        defaultValue=""
                        rules={{
                          required: 'Name is required',
                          maxLength: {
                            value: 100,
                            message: 'Name cannot exceed 100 characters',
                          },
                        }}
                        render={({ field }) => (
                          <>
                            <input
                              {...field}
                              type="text"
                              id="name"
                              placeholder="John Doe"
                            />
                            {errors.name && <span style={{ color: 'red', fontSize: '0.875rem', marginTop: '4px' }}>{errors.name.message}</span>}
                          </>
                        )}
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="email">Email Address</label>
                      <Controller
                        name="email"
                        control={control}
                        defaultValue=""
                        rules={{
                          required: 'Email is required',
                          pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: 'Please enter a valid email address',
                          },
                        }}
                        render={({ field }) => (
                          <>
                            <input
                              {...field}
                              type="email"
                              id="email"
                              placeholder="john@company.com"
                            />
                            {errors.email && <span style={{ color: 'red', fontSize: '0.875rem', marginTop: '4px' }}>{errors.email.message}</span>}
                          </>
                        )}
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="subject">Subject</label>
                      <Controller
                        name="subject"
                        control={control}
                        defaultValue=""
                        rules={{
                          required: 'Subject is required',
                          maxLength: {
                            value: 200,
                            message: 'Subject cannot exceed 200 characters',
                          },
                        }}
                        render={({ field }) => (
                          <>
                            <input
                              {...field}
                              type="text"
                              id="subject"
                              placeholder="What is your inquiry about?"
                            />
                            {errors.subject && <span style={{ color: 'red', fontSize: '0.875rem', marginTop: '4px' }}>{errors.subject.message}</span>}
                          </>
                        )}
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="message">Message</label>
                      <Controller
                        name="message"
                        control={control}
                        defaultValue=""
                        rules={{
                          required: 'Message is required',
                          maxLength: {
                            value: 2000,
                            message: 'Message cannot exceed 2000 characters',
                          },
                        }}
                        render={({ field }) => (
                          <>
                            <textarea
                              {...field}
                              id="message"
                              placeholder="Tell us about your project..."
                              rows={5}
                            />
                            {errors.message && <span style={{ color: 'red', fontSize: '0.875rem', marginTop: '4px' }}>{errors.message.message}</span>}
                          </>
                        )}
                      />
                    </div>
                    <button type="submit" className={styles.submitButton} disabled={isSubmitting}>
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                      <Send size={18} />
                    </button>
                  </form>
                )}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className={styles.contactInfo}>
                <h2>Contact Information</h2>
                <p>We're here to help and answer any question you might have.</p>

                {contactInfo.map((info, idx) => (
                  <motion.a
                    key={info.title}
                    href={info.href}
                    className={styles.infoItem}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <div className={styles.infoIcon}>
                      <info.icon size={24} />
                    </div>
                    <div>
                      <h4>{info.title}</h4>
                      <p>{info.value}</p>
                    </div>
                  </motion.a>
                ))}

                <div className={styles.responseTime}>
                  <h4>Response Time</h4>
                  <p>We typically respond within 24 hours during business days.</p>
                </div>
              </div>
            </motion.div>
          </Grid>
        </SectionContainer>
      </Section>

      <Section className={styles.faqSection}>
        <SectionContainer>
          <SectionHeader
            subtitle="FAQ"
            title="Frequently asked questions"
            description="Find answers to common questions about our services"
          />
          <Grid cols={2}>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div className={styles.faqItem}>
                <h4>What's the typical project timeline?</h4>
                <p>Most engagements start delivering value within 6-12 weeks, depending on scope and complexity.</p>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <div className={styles.faqItem}>
                <h4>How much does it cost?</h4>
                <p>Pricing varies based on scope. We offer flexible engagement models. Let's discuss your needs.</p>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              <div className={styles.faqItem}>
                <h4>Do you provide ongoing support?</h4>
                <p>Yes, all our clients receive 24/7 support and continuous optimization of their AI systems.</p>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
              <div className={styles.faqItem}>
                <h4>Is my data secure?</h4>
                <p>Absolutely. We maintain SOC 2, ISO 27001, and HIPAA compliance with enterprise-grade security.</p>
              </div>
            </motion.div>
          </Grid>
        </SectionContainer>
      </Section>
    </main>
  );
}
