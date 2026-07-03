import { useState, useEffect } from 'react';
import styles from './SuccessStories.module.css';
import { successStories } from '../../data/siteData';

export default function SuccessStories() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [storiesList, setStoriesList] = useState(successStories);

  // Normalize story shapes coming from API (Mongo) or local `siteData` format
  const normalize = (s: any) => {
    // If already in the frontend shape, return as-is
    if (s && (s.client || s.challenge || s.tech)) return s;

    const id = s.id || s._id || (s.title ? s.title.replace(/\s+/g, '-').toLowerCase() : undefined);
    const client = s.client || s.clientName || s.clientCompany || s.title || 'Unknown';
    const industry = s.industry || s.category || 'General';
    const challenge = s.challenge || s.description || s.excerpt || '';
    const solution = s.solution || s.content || '';
    const tech = Array.isArray(s.tech) ? s.tech : (s.tech ? [s.tech] : []);
    const results = Array.isArray(s.results)
      ? s.results
      : s.resultMetrics
      ? Object.values(s.resultMetrics).filter(Boolean)
      : [];

    return { ...s, id, client, industry, challenge, solution, tech, results };
  };

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch('/api/success-stories');
        if (res.ok) {
          const data = await res.json();
            if (Array.isArray(data) && data.length > 0) {
              setStoriesList(data.map(normalize));
            }
        }
      } catch (err) {
        console.error('Error fetching success stories from API', err);
      }
    };
    load();
  }, []);

  return (
    <main className={styles.page}>
      <section className={styles.header}>
        <span>Success Stories</span>
        <h1>Case studies showing measurable AI impact.</h1>
        <p>Explore how our enterprise clients improved operations, customer outcomes, and decision velocity.</p>
      </section>

      <section className={styles.grid}>
        {storiesList.map((storyRaw) => {
          const story = normalize(storyRaw);
          const expanded = openId === story.id;
          return (
            <article key={story.id} className={styles.card}>
              <div className={styles.cardHeader}>
                <div>
                  <span>{story.industry}</span>
                  <h2>{story.client}</h2>
                </div>
                <button onClick={() => setOpenId(expanded ? null : story.id)}>
                  {expanded ? 'Hide details' : 'View details'}
                </button>
              </div>
              <div className={styles.summary}>
                <div>
                  <strong>Challenge</strong>
                  <p>{story.challenge}</p>
                </div>
                <div>
                  <strong>Solution</strong>
                  <p>{story.solution}</p>
                </div>
              </div>
              {expanded && (
                <div className={styles.details}>
                  <div>
                    <strong>Technology</strong>
                    <div className={styles.techList}>
                      {Array.isArray(story.tech) && story.tech.length > 0 ? (
                        story.tech.map((tech) => (
                          <span key={tech}>{tech}</span>
                        ))
                      ) : (
                        <span>Not specified</span>
                      )}
                    </div>
                  </div>
                  <div>
                    <strong>Results</strong>
                    <ul>
                      {Array.isArray(story.results) && story.results.length > 0 ? (
                        story.results.map((result) => (
                          <li key={result}>{result}</li>
                        ))
                      ) : (
                        <li>No metrics available</li>
                      )}
                    </ul>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </section>
    </main>
  );
}
