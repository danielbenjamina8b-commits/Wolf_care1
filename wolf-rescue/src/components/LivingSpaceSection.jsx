import React from 'react';
import { motion } from 'framer-motion';
import { Check, Compass, Home, Trees, VolumeX } from 'lucide-react';

const INDOOR_FEATURES = [
  'Quiet sleeping and resting areas insulated from external traffic or machinery.',
  'Comfortable natural bedding (clean dry straw, untreated wood shavings, and dry soil mats).',
  'Passive and mechanical temperature and ventilation management for regional climate comfort.',
  'Enclosed visual hiding spaces and recessed alcoves for total privacy during stress recovery.',
  'Low-noise acoustic buffers so sudden human voices or equipment sounds do not startle the wolf.',
];

const OUTDOOR_FEATURES = [
  'Large naturalistic habitat designed to preserve wild spatial choice and low stress.',
  'Native grass, scrub brush, and seasonal vegetation providing sensory cover.',
  'Layered overhead shade canopies and weatherproof rock or timber shelters.',
  'Continuous safe drinking water access via sanitized stone basins and frost/heat-protected lines.',
  'Varied natural terrain including gentle slopes, boulders, and fallen logs.',
  'Dedicated soil and sand digging zones supporting natural burrowing and caching instincts.',
];

export default function LivingSpaceSection() {
  return (
    <section id="living-space" className="section section--white">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">
            <Compass size={14} />
            <span>Section 3 · Spatial &amp; Habitat Welfare</span>
          </span>
          <h2 className="section-title">Indoor &amp; Outdoor Living Space</h2>
          <p className="section-lead">
            Rehabilitating a wolf requires balancing a tranquil, climate-managed indoor retreat
            with an expansive outdoor ecosystem that respects wild movement and privacy.
          </p>
        </div>

        <div className="grid-2">
          <motion.article
            className="card card--beige"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
          >
            <img
              src="/images/indoor-den.jpg"
              alt="Quiet wildlife sanctuary indoor recovery den with natural bedding"
              style={{
                width: '100%',
                height: '220px',
                objectFit: 'cover',
                borderRadius: '12px',
                marginBottom: '1.25rem',
              }}
            />
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.8rem' }}>
              <span className="icon-box" style={{ marginBottom: 0 }}>
                <Home size={20} />
              </span>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', margin: 0 }}>
                Indoor Recovery Environment
              </h3>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.65rem' }}>
              {INDOOR_FEATURES.map((item) => (
                <li
                  key={item}
                  style={{ display: 'flex', gap: '0.6rem', fontSize: '0.94rem', color: 'var(--text-secondary)' }}
                >
                  <Check size={17} color="#1f4e39" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.article>

          <motion.article
            className="card card--beige"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08 }}
          >
            <img
              src="/images/wolf-enrichment.jpg"
              alt="Naturalistic outdoor wolf sanctuary terrain with logs and water pool"
              style={{
                width: '100%',
                height: '220px',
                objectFit: 'cover',
                borderRadius: '12px',
                marginBottom: '1.25rem',
              }}
            />
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.8rem' }}>
              <span className="icon-box" style={{ marginBottom: 0 }}>
                <Trees size={20} />
              </span>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', margin: 0 }}>
                Outdoor Naturalistic Habitat
              </h3>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.65rem' }}>
              {OUTDOOR_FEATURES.map((item) => (
                <li
                  key={item}
                  style={{ display: 'flex', gap: '0.6rem', fontSize: '0.94rem', color: 'var(--text-secondary)' }}
                >
                  <Check size={17} color="#1f4e39" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        </div>

        <div className="callout callout--forest" style={{ marginTop: '2rem' }}>
          <VolumeX size={24} style={{ flexShrink: 0, marginTop: '0.15rem' }} />
          <div>
            <h4 style={{ margin: '0 0 0.35rem', fontSize: '1.05rem' }}>
              Why Wolves Need Far More Space &amp; Complexity Than Domestic Dogs
            </h4>
            <p style={{ margin: 0, fontSize: '0.94rem' }}>
              Thousands of years of domestication adapted domestic dogs to live closely with humans
              in compact homes. Wild wolves retain vast natural ranging instincts, heightened
              sensory vigilance, long flight-distance thresholds, and complex patrolling and
              foraging drives. Confining a wolf to small yards or barren runs triggers severe
              chronic cortisol elevation, fence-line pacing, self-injury, and behavioral decline.
              Multi-zone vegetative cover, elevation shifts, and deep natural substrates are
              essential to psychological welfare.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
