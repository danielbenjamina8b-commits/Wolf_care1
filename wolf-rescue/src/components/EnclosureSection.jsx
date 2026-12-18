import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Lock, ShieldAlert, ShieldCheck } from 'lucide-react';
import { ENCLOSURE_FEATURES } from '../data/sampleData';

export default function EnclosureSection() {
  const [activeId, setActiveId] = useState(ENCLOSURE_FEATURES[0].id);
  const activeFeature =
    ENCLOSURE_FEATURES.find((item) => item.id === activeId) || ENCLOSURE_FEATURES[0];

  return (
    <section id="enclosure" className="section section--beige">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">
            <ShieldCheck size={14} />
            <span>Section 2 · Containment Engineering</span>
          </span>
          <h2 className="section-title">Secure Wildlife Enclosure Design</h2>
          <p className="section-lead">
            Safe wolf rehabilitation depends on specialized physical containment that prevents
            escape, eliminates public contact risks, and gives the rescued wolf quiet security
            without intrusive human disturbance.
          </p>
        </div>

        <div className="enclosure-layout">
          <div className="enclosure-list" role="tablist" aria-label="Enclosure Specifications">
            {ENCLOSURE_FEATURES.map((feature, index) => {
              const isActive = feature.id === activeId;
              return (
                <button
                  key={feature.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`enclosure-tab ${isActive ? 'enclosure-tab--active' : ''}`}
                  onClick={() => setActiveId(feature.id)}
                >
                  <div>
                    <div
                      style={{
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.07em',
                        color: 'var(--forest-700)',
                        marginBottom: '0.2rem',
                      }}
                    >
                      0{index + 1} · {feature.badge}
                    </div>
                    <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)' }}>
                      {feature.title}
                    </div>
                  </div>
                  <ChevronRight
                    size={18}
                    style={{
                      color: isActive ? 'var(--forest-800)' : 'var(--text-muted)',
                      transform: isActive ? 'translateX(2px)' : 'none',
                      transition: 'transform 0.15s ease',
                    }}
                  />
                </button>
              );
            })}
          </div>

          <motion.div
            key={activeFeature.id}
            className="enclosure-preview"
            initial={{ opacity: 0.65, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            <img
              src="/images/enclosure-habitat.jpg"
              alt="Professionally engineered forested hillside wolf sanctuary enclosure"
              className="enclosure-preview__img"
            />
            <div className="enclosure-preview__body">
              <span className="eyebrow" style={{ marginBottom: '0.75rem' }}>
                <Lock size={12} />
                <span>{activeFeature.badge}</span>
              </span>
              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.7rem',
                  margin: '0 0 0.65rem',
                }}
              >
                {activeFeature.title}
              </h3>
              <p style={{ fontWeight: 600, color: 'var(--forest-900)', margin: '0 0 0.75rem' }}>
                {activeFeature.summary}
              </p>
              <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '0.94rem' }}>
                {activeFeature.details}
              </p>
            </div>
          </motion.div>
        </div>

        <div className="callout callout--warning" role="note">
          <ShieldAlert size={22} style={{ flexShrink: 0, marginTop: '0.1rem' }} />
          <div>
            <strong>Specialist Wildlife Engineering Required:</strong> Do not use generic
            residential dog kennels, chain-link backyard runs, or improvised household fencing.
            Every wolf containment barrier, gate latch, and buffer zone must be professionally
            designed, structurally certified, and approved by qualified wildlife specialists and
            competent forest authorities.
          </div>
        </div>
      </div>
    </section>
  );
}
