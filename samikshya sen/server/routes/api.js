import express from 'express';
import { Anthropic } from '@anthropic-ai/sdk';
import adminRoutes from './admin.js';
import enquiriesRoutes from './enquiries.js';
import registrationsRoutes from './registrations.js';
import chatbotRoutes from './chatbot.js';
import articlesRoutes from './articles.js';
import eventsRoutes from './events.js';
import galleryRoutes from './gallery.js';
import successStoriesRoutes from './successStories.js';
import Event from '../models/Event.js';
import Article from '../models/Article.js';

const router = express.Router();

// Health check
router.get('/health', (req, res) => res.json({ status: 'ok' }));

// AI Chat endpoint
router.post('/chat', async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== 'string' || message.trim().length === 0) {
      return res.status(400).json({ message: 'Message is required' });
    }

    // If Anthropic API key is not set, use the local rule-based responder.
    if (!process.env.ANTHROPIC_API_KEY) {
      const text = message.toLowerCase();
      let fallback = "I'm here to help — ask about events, articles, gallery, services, or contact details."

      // Greeting-aware reply
      const greetings = ['hi', 'hello', 'hey', 'hey there', 'good morning', 'good afternoon', 'good evening'];
      if (greetings.some(g => text === g || text.startsWith(g + ' ') || text.includes(g + '!') || text.includes(g + '.'))) {
        fallback = "Hello — I'm Adera's assistant. We provide: AI Strategy & Transformation; Process Automation; AI Product Engineering; Decision Intelligence. Typical engagement ranges: Assessments $10k–$30k; Pilots/POCs $30k–$100k; Production engagements $100k+. For a custom quote, contact contact@adera.ai. What would you like to do?";
        return res.json({ reply: fallback });
      }

      if (text.includes('event') || text.includes('events')) {
        // Query upcoming events from DB
        try {
          const events = await Event.find({}).sort({ date: 1 }).limit(5).select('title date location description').lean();
          if (events && events.length) {
            const list = events.slice(0, 3).map((e, i) => {
              const d = e.date ? new Date(e.date).toLocaleString('en-US', { dateStyle: 'medium' }) : 'TBA';
              const desc = e.description ? (e.description.length > 120 ? e.description.slice(0, 117) + '...' : e.description) : '';
              return `${i + 1}. ${e.title} — ${d} at ${e.location}${desc ? ' — ' + desc : ''}`;
            }).join('\n');
            fallback = `Here are the next ${Math.min(events.length,3)} events:\n${list}\nFor full details visit /events`;
          } else {
            fallback = 'There are no upcoming events listed right now. You can check /events later or contact us at contact@adera.ai.';
          }
        } catch (err) {
          console.error('Error fetching events for chat responder:', err);
          fallback = 'You can view our upcoming events on the Events page: /events. Want me to list the next few events?';
        }
      } else if (text.includes('article') || text.includes('articles') || text.includes('blog')) {
        // Query recent published articles from DB and return short LLM-style summaries
        try {
          const articles = await Article.find({ published: true }).sort({ createdAt: -1 }).limit(5).select('title description author content').lean();
          const summarize = (txt) => {
            if (!txt) return '';
            // Try to get first two sentences
            const sentences = txt.replace(/\n+/g, ' ').split(/(?<=[.!?])\s+/);
            if (sentences.length >= 2) return (sentences[0] + ' ' + sentences[1]).trim().slice(0, 220) + (sentences[0].length + sentences[1].length > 220 ? '...' : '');
            // Fallback to first 220 chars
            return txt.trim().slice(0, 220) + (txt.trim().length > 220 ? '...' : '');
          };

          if (articles && articles.length) {
            const list = articles.slice(0,3).map((a,i) => {
              const summary = a.content ? summarize(a.content) : (a.description ? (a.description.slice(0,200) + (a.description.length>200? '...':'')) : 'No summary available.');
              return `${i + 1}. ${a.title}${a.author ? ' — ' + a.author : ''}\n   ${summary}`;
            }).join('\n\n');
            fallback = `Here are the most recent ${Math.min(articles.length,3)} articles with short summaries:\n\n${list}\n\nRead more at /articles`;
          } else {
            fallback = 'There are no published articles right now. Check /articles later.';
          }
        } catch (err) {
          console.error('Error fetching articles for chat responder:', err);
          fallback = 'We have articles on enterprise AI. Check /articles or ask me to show recent article titles.';
        }
      } else if (text.includes('contact') || text.includes('email') || text.includes('phone')) {
        fallback = 'You can reach us at contact@adera.ai or (415) 939-2228.';
      } else if (text.includes('gallery') || text.includes('photo') || text.includes('images')) {
        fallback = 'Browse our gallery at /gallery to see photos from workshops and events.';
      } else if (text.includes('success') || text.includes('story')) {
        fallback = 'See client success stories on /success-stories for case studies and outcomes.';
      }

      return res.json({ reply: fallback });
    }

    const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

    try {
      const response = await client.messages.create({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 1024,
        system: 'You are a helpful assistant for Adera, an AI consulting company. Answer questions about our AI services, products, events, and how to contact us. Keep responses concise and friendly.',
        messages: [
          {
            role: 'user',
            content: message,
          },
        ],
      });

      const reply = response.content && response.content[0] && response.content[0].type === 'text'
        ? response.content[0].text
        : 'Unable to process response';

      return res.json({ reply });
    } catch (err) {
      console.error('Anthropic error:', err);
      console.error('Anthropic error detail:', err && err.message ? err.message : err);
      // Simple rule-based offline responder
      const text = message.toLowerCase();
      let fallback = "I'm here to help — ask about events, articles, gallery, services, or contact details. For pricing and quotes contact contact@adera.ai.";

      if (text.includes('event') || text.includes('events')) {
        fallback = 'You can view our upcoming events on the Events page: /events. Want me to list the next few events?';
      } else if (text.includes('article') || text.includes('articles') || text.includes('blog')) {
        fallback = 'We have articles on enterprise AI. Check /articles or ask me to show recent article titles.';
      } else if (text.includes('contact') || text.includes('email') || text.includes('phone')) {
        fallback = 'You can reach us at contact@adera.ai or (415) 939-2228.';
      } else if (text.includes('gallery') || text.includes('photo') || text.includes('images')) {
        fallback = 'Browse our gallery at /gallery to see photos from workshops and events.';
      } else if (text.includes('success') || text.includes('story')) {
        fallback = 'See client success stories on /success-stories for case studies and outcomes.';
      }

      return res.json({ reply: fallback });
    }
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ message: 'Failed to process chat request' });
  }
});

// Route handlers
router.use('/admin', adminRoutes);
router.use('/enquiries', enquiriesRoutes);
router.use('/registrations', registrationsRoutes);
router.use('/chatbot', chatbotRoutes);
router.use('/articles', articlesRoutes);
router.use('/events', eventsRoutes);
router.use('/gallery', galleryRoutes);
router.use('/success-stories', successStoriesRoutes);

export default router;
