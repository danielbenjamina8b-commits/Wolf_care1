import React from 'react';
import { motion } from 'framer-motion';
import { Ban, Compass, Sparkles } from 'lucide-react';
import { ENRICHMENT_ACTIVITIES } from '../data/sampleData';

const AVOID_PRACTICES = [
  'Forced exercise, treadmill conditioning, or coerced physical exertion.',
  'Unnecessary human interaction, petting, leash training, or crowd exposure.',
  'High-stress novelty overload, loud sensory stimuli, or competitive resource triggers.',
];

export default function EnrichmentSection() {
  return (
    <section id="enrichment" className="section section--forest">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">
            <Sparkles size={14} />
            <span>Section 5 · Naturalistic Behavioral Welfare</span>
          </span>
          <h2 className="section-title">Enrichment &amp; Voluntary Exercise</h2>
          <p className="section-lead">
            Enrichment gives a wild wolf choice, sensory variety, and mental agency without
            forcing human contact or artificial performance.
          </p>
        </div>

        <div className="grid-4">
          {ENRICHMENT_ACTIVITIES.map((item, idx) => (
            <motion.article
              key={item.title}
              className="card card--dark"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
            >
              <span className="icon-box">
                <Compass size={18} />
              </span>
              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.3rem',
                  margin: '0 0 0.45rem',
                  color: '#ffffff',
                }}
              >
                {item.title}
              </h3>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'rgba(243, 239, 228, 0.8)' }}>
                {item.detail}
              </p>
            </motion.article>
          ))}
        </div>

        <div
          style={{
            marginTop: '2.2rem',
            background: 'rgba(153, 46, 46, 0.22)',
            border: '1px solid rgba(240, 140, 140, 0.35)',
            borderRadius: '16px',
            padding: '1.4rem 1.6rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.75rem' }}>
            <Ban size={20} color="#ffb4b4" />
            <h3 style={{ margin: 0, fontSize: '1.1rem', color: '#ffdede' }}>
              Strictly Avoided Practices During Rehabilitation
            </h3>
          </div>
          <div className="grid-3">
            {AVOID_PRACTICES.map((text) => (
              <div
                key={text}
                style={{
                  fontSize: '0.9rem',
                  color: '#ffecec',
                  background: 'rgba(0, 0, 0, 0.2)',
                  padding: '0.85rem 1rem',
                  borderRadius: '10px',
                }}
              >
                {text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
