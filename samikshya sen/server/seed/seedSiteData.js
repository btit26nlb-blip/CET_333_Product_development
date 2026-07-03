import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Article from '../models/Article.js';
import Event from '../models/Event.js';
import GalleryItem from '../models/GalleryItem.js';
import SuccessStory from '../models/SuccessStory.js';

dotenv.config();

const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/adera-ai';

const sampleArticles = [
  {
    title: 'Building an AI Governance Framework for Global Teams',
    description: 'Practical guardrails for deploying enterprise AI with confidence and accountability.',
    content: 'In regulated industries, governance is the foundation for scaling AI responsibly. Start with clear decision rights, model inventory, and review cycles. Empower teams with dashboards that track data quality, performance drift, and compliance status. A governance framework bridges engineering, risk, and business stakeholders while enabling iterative model refinement.',
    image: 'https://images.unsplash.com/photo-1517520287167-4bbf64a00d66?auto=format&fit=crop&w=1200&q=80',
    author: 'Priya Kannan',
    category: 'Governance',
    tags: [],
  },
  {
    title: 'AI-Driven Decisioning in Operations Strategy',
    description: 'How to design systems that combine human judgment with predictive analytics.',
    content: 'Decision intelligence creates a partnership between humans and machines. The key is to present insights in context, so business leaders can act quickly. Build explanations, scenario simulations, and continuous feedback loops into your analytics platform. This raises trust and reduces operational friction across teams.',
    image: 'https://images.unsplash.com/photo-1556155092-490a1ba16284?auto=format&fit=crop&w=1200&q=80',
    author: 'Noah Brooks',
    category: 'Strategy',
    tags: [],
  },
  {
    title: 'Scaling a Data Mesh for AI Adoption',
    description: 'A practical playbook for decentralizing data access while preserving governance.',
    content: 'Data mesh enables domain teams to own their data products while maintaining interoperability. Start with common schemas, automated lineage, and platform services that reduce duplication. AI teams can then build models on trusted datasets and deploy insights faster without waiting on centralized bottlenecks.',
    image: 'https://images.unsplash.com/photo-1517411032316-049f8fadfbd4?auto=format&fit=crop&w=1200&q=80',
    author: 'Simone Duarte',
    category: 'Data',
    tags: [],
  },
  {
    title: 'Securing AI Platforms in Hybrid Cloud Environments',
    description: 'Key controls for protecting sensitive data and models wherever they run.',
    content: 'Hybrid architectures demand consistent identity, encryption, and monitoring across on-premise and cloud services. Integrate model inventories with policy enforcement, and instrument model behavior for anomalous activity. Effective security is both preventative and observability-driven.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
    author: 'Ibrahim Farah',
    category: 'Security',
    tags: [],
  },
  {
    title: 'Designing Customer AI Experiences with Trust',
    description: 'Best practices for building AI products users rely on daily.',
    content: 'Trust in customer-facing AI comes from clear intent, transparent responses, and simple escalation paths. Use conversational design to surface predictions and let users validate suggestions. Measure success with adoption, error recovery, and satisfaction metrics.',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80',
    author: 'Lina Morales',
    category: 'Product',
    tags: [],
  },
  {
    title: 'Observability for Machine Learning in Production',
    description: 'The metrics and alerts every model operations team should track.',
    content: 'Monitoring model quality requires more than accuracy scores. Instrument feature distributions, prediction latency, and business impact signals. Build dashboards that show drift, alert on anomalies, and make it easy for operations teams to act before performance degrades.',
    image: 'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&w=1200&q=80',
    author: 'Adrian Park',
    category: 'MLOps',
    tags: [],
  },
  {
    title: 'Design Ops for Cross-Functional AI Teams',
    description: 'Bringing product, design, and engineering together for faster AI launches.',
    content: 'A strong design ops practice reduces friction and improves alignment. Establish shared component libraries, review rhythms, and clear acceptance criteria. This lets teams iterate quickly while maintaining quality across AI experiences.',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    author: 'Mina Roth',
    category: 'Operations',
    tags: [],
  },
  {
    title: 'Driving Enterprise AI Adoption with Change Management',
    description: 'How to move from pilot to enterprise-scale AI deployment.',
    content: 'Adoption depends on clear value, leadership sponsorship, and operational readiness. Build training programs, celebrate early wins, and standardize reuse patterns. This creates momentum and reduces the risk of stalled projects.',
    image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
    author: 'David Kim',
    category: 'Adoption',
    tags: [],
  },
];

const sampleEvents = [
  {
    title: 'AI Leadership Summit 2026',
    date: new Date('July 18, 2026').toISOString(),
    location: 'Seattle, WA',
    description: 'A one-day forum for senior technology leaders to explore enterprise AI strategy and governance.',
    capacity: 500,
    tags: ['leadership'],
    status: 'upcoming',
  },
  {
    title: 'ModelOps Workshop',
    date: new Date('August 9, 2026').toISOString(),
    location: 'Austin, TX',
    description: 'Hands-on sessions for operationalizing models with monitoring, retraining, and compliance workflows.',
    capacity: 150,
    tags: ['modelops'],
    status: 'upcoming',
  },
  {
    title: 'Data Mesh Roundtable',
    date: new Date('September 14, 2026').toISOString(),
    location: 'Virtual',
    description: 'A collaborative discussion with data leaders on distributed ownership and AI-ready pipelines.',
    capacity: 200,
    tags: ['data'],
    status: 'upcoming',
  },
  {
    title: 'Customer AI Lab',
    date: new Date('October 21, 2026').toISOString(),
    location: 'Boston, MA',
    description: 'Interactive design labs that help teams prototype trusted customer-facing AI services.',
    capacity: 100,
    tags: ['customer'],
    status: 'upcoming',
  },
];

const sampleGallery = [
  { title: 'Collaborative strategy session', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80', description: '', featured: false, tags: [] },
  { title: 'AI product review', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80', description: '', featured: false, tags: [] },
  { title: 'Data science team working', image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=900&q=80', description: '', featured: false, tags: [] },
  { title: 'Executive briefing', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80', description: '', featured: false, tags: [] },
  { title: 'Team collaboration', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80', description: '', featured: false, tags: [] },
  { title: 'Technology development', image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=900&q=80', description: '', featured: false, tags: [] },
  { title: 'Enterprise solutions', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80', description: '', featured: false, tags: [] },
  { title: 'Client partnership', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80', description: '', featured: false, tags: [] },
  { title: 'Innovation workshop', image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=900&q=80', description: '', featured: false, tags: [] },
  { title: 'AI integration', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80', description: '', featured: false, tags: [] },
  { title: 'Success stories', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80', description: '', featured: false, tags: [] },
  { title: 'Future vision', image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=900&q=80', description: '', featured: false, tags: [] },
];

const sampleStories = [
  {
    title: 'AstraBank Case Study',
    description: 'Legacy reporting and risk assessment processes slowed decisions.',
    content: 'Built a decision intelligence platform that merged risk, compliance, and treasury data.',
    clientName: 'AstraBank',
    clientCompany: 'AstraBank',
    image: '',
    resultMetrics: { metric1: '45% faster risk reporting', metric2: '30% fewer manual validations', metric3: '2x forecast accuracy' },
    category: 'Financial Services',
    featured: false,
  },
  {
    title: 'HelioCare Case Study',
    description: 'Clinical operations lacked visibility into patient care demand patterns.',
    content: 'Deployed an AI-powered scheduling engine with predictive patient flow models.',
    clientName: 'HelioCare',
    clientCompany: 'HelioCare',
    image: '',
    resultMetrics: { metric1: '18% reduction in wait times', metric2: '25% better bed utilization', metric3: '45% fewer overtime hours' },
    category: 'Healthcare',
    featured: false,
  },
  {
    title: 'GridPoint Energy Case Study',
    description: 'Field maintenance scheduling relied on outdated condition data.',
    content: 'Created a sensor-driven asset monitoring and maintenance prioritization workflow.',
    clientName: 'GridPoint Energy',
    clientCompany: 'GridPoint Energy',
    image: '',
    resultMetrics: { metric1: '22% lower downtime', metric2: '33% increase in preventive maintenance', metric3: '20% cost savings' },
    category: 'Energy',
    featured: false,
  },
  {
    title: 'BlueArk Retail Case Study',
    description: 'Customer service agents had long resolution cycles.',
    content: 'Built a conversational intelligence layer with smart routing and summarization.',
    clientName: 'BlueArk Retail',
    clientCompany: 'BlueArk Retail',
    image: '',
    resultMetrics: { metric1: '50% faster first response', metric2: '28% increase in CSAT', metric3: '30% fewer escalations' },
    category: 'Retail',
    featured: false,
  },
  {
    title: 'MetroTransit Case Study',
    description: 'Ridership forecasting lacked real-time demand signals.',
    content: 'Launched a hybrid model combining sensor data with schedule planning.',
    clientName: 'MetroTransit',
    clientCompany: 'MetroTransit',
    image: '',
    resultMetrics: { metric1: '12% improved service reliability', metric2: '18% better resource planning', metric3: '10% lower operational cost' },
    category: 'Transportation',
    featured: false,
  },
  {
    title: 'Aurora Media Case Study',
    description: 'Content planners struggled to identify trending creative themes.',
    content: 'Delivered an AI insight engine that surfaced audience signals and campaign performance.',
    clientName: 'Aurora Media',
    clientCompany: 'Aurora Media',
    image: '',
    resultMetrics: { metric1: '40% faster editorial planning', metric2: '22% uplift in campaign engagement', metric3: '15% increase in ad revenue' },
    category: 'Media',
    featured: false,
  },
];

async function seed() {
  try {
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB for seeding');

    // Append sample items only if an item with the same title (and client for stories) doesn't already exist.
    for (const a of sampleArticles) {
      const exists = await Article.findOne({ title: a.title });
      if (!exists) {
        await Article.create(a);
        console.log('Inserted article:', a.title);
      }
    }

    for (const e of sampleEvents) {
      const exists = await Event.findOne({ title: e.title, date: new Date(e.date) });
      if (!exists) {
        await Event.create(e);
        console.log('Inserted event:', e.title);
      }
    }

    for (const g of sampleGallery) {
      const exists = await GalleryItem.findOne({ title: g.title });
      if (!exists) {
        await GalleryItem.create(g);
        console.log('Inserted gallery item:', g.title);
      }
    }

    for (const s of sampleStories) {
      const exists = await SuccessStory.findOne({ title: s.title, clientName: s.clientName });
      if (!exists) {
        await SuccessStory.create(s);
        console.log('Inserted success story:', s.title);
      }
    }

    await mongoose.disconnect();
    console.log('Seeding complete');
  } catch (err) {
    console.error('Seeding failed', err);
    process.exit(1);
  }
}

import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);

if (process.argv[1] === __filename) {
  seed();
}

export default seed;
