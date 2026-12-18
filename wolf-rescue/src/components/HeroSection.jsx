import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  AlertTriangle,
  ArrowDownRight,
  Calendar,
  CheckCircle2,
  Circle,
  Shield,
} from 'lucide-react';

function AnimatedNumber({ target, suffix = '' }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let frameId;
    const duration = 900;
    const start = performance.now();

    const tick = (now) => {
      const elapsed = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setValue(Math.round(target * eased));
      if (elapsed < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [target]);

  return (
    <span>
      {value}
      {suffix}
    </span>
  );
}

export default function HeroSection({ wolfProfile, stats, isDemoMode }) {
  const milestones = wolfProfile.milestones || [];

  const scrollToCarePlan = () => {
    const target = document.querySelector('#enclosure');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="hero">
      <div
        className="hero__bg"
        style={{ backgroundImage: `url('/images/hero-wolf.jpg')` }}
        aria-hidden="true"
      />
      <div className="hero__overlay" aria-hidden="true" />

      <div className="container hero__grid">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="hero__badge">
            <Shield size={14} />
            <span>Authorized Wildlife Care &amp; Conservation Protocol</span>
          </span>

          <h1 className="hero__title">Wolf Rescue &amp; Rehabilitation Center</h1>
          <p className="hero__subtitle">
            A Safe Place to Recover, Rebuild Trust and Live Naturally
          </p>

          <p className="hero__desc">
            Our sanctuary provides specialized, low-stress rehabilitation for a rescued wolf
            recovered from hazardous, improper confinement. Through veterinary medicine,
            protected-contact care, and expansive naturalistic habitats, we support physical
            healing while preserving natural wild instincts.
          </p>

          <div className="hero__notice" role="note">
            <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'flex-start' }}>
              <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: '0.15rem' }} />
              <span>
                <strong>Wildlife Welfare Principle:</strong> A wolf is a wild apex predator,
                not a domestic dog or ordinary pet. Private home ownership is unsafe, unlawful
                without statutory wildlife permits, and never an acceptable alternative to
                authorized wildlife care.
              </span>
            </div>
          </div>

          <div className="hero__cta-row">
            <button
              type="button"
              className="btn btn--ochre"
              onClick={scrollToCarePlan}
            >
              <span>Explore Care Plan</span>
              <ArrowDownRight size={17} />
            </button>

            <a href="#regulations" className="btn btn--ghost-light">
              <span>Legal Compliance (India / TN)</span>
            </a>
          </div>

          <div className="hero__stats">
            <div className="stat-glass">
              <div className="stat-glass__value">
                <AnimatedNumber target={24} suffix="/7" />
              </div>
              <div className="stat-glass__label">Remote Welfare Telemetry</div>
            </div>

            <div className="stat-glass">
              <div className="stat-glass__value">
                <AnimatedNumber target={stats.careLogsCount} />
              </div>
              <div className="stat-glass__label">Care Logs Recorded</div>
            </div>

            <div className="stat-glass">
              <div className="stat-glass__value">
                <AnimatedNumber target={stats.enrichmentCount} />
              </div>
              <div className="stat-glass__label">Enrichment Sessions</div>
            </div>

            <div className="stat-glass">
              <div className="stat-glass__value">
                <AnimatedNumber target={0} />
              </div>
              <div className="stat-glass__label">Public Direct Contact</div>
            </div>
          </div>
        </motion.div>

        <motion.aside
          className="glass-card"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12 }}
          aria-label="Rescued Wolf Profile and Recovery Progress"
        >
          <div className="profile-card__header">
            <img
              src={wolfProfile.profileImage || '/images/hero-wolf.jpg'}
              alt={`Profile view of ${wolfProfile.wolfName}`}
              className="profile-card__avatar"
            />
            <div>
              <span className="profile-card__pill">
                <Activity size={12} />
                {isDemoMode ? 'Fictional Sample Profile' : 'Active Sanctuary Record'}
              </span>
              <h2
                style={{
                  fontFamily: 'var(--font-serif)',
                  margin: '0.35rem 0 0.1rem',
                  fontSize: '1.55rem',
                }}
              >
                {wolfProfile.wolfName}
              </h2>
              <div style={{ fontSize: '0.82rem', color: 'var(--sage-300)' }}>
                {wolfProfile.species || 'Canis lupus pallipes'} · {wolfProfile.age}
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.84rem',
              color: '#e5ede7',
              marginBottom: '0.75rem',
            }}
          >
            <Calendar size={14} />
            <span>Rescue Intake Date: {wolfProfile.rescueDate}</span>
          </div>

          <p
            style={{
              fontSize: '0.88rem',
              color: 'rgba(243, 239, 228, 0.86)',
              margin: '0 0 1rem',
            }}
          >
            {wolfProfile.rescueBackground}
          </p>

          <div
            style={{
              background: 'rgba(255,255,255,0.08)',
              padding: '0.85rem 1rem',
              borderRadius: '12px',
              marginBottom: '1rem',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.84rem',
                fontWeight: 600,
              }}
            >
              <span>Rehabilitation Recovery Progress</span>
              <span>{wolfProfile.recoveryProgress}%</span>
            </div>
            <div className="progress-bar" role="progressbar" aria-valuenow={wolfProfile.recoveryProgress} aria-valuemin={0} aria-valuemax={100}>
              <motion.div
                className="progress-bar__fill"
                initial={{ width: 0 }}
                animate={{ width: `${wolfProfile.recoveryProgress}%` }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
              />
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--sage-300)' }}>
              <strong>Health Status:</strong> {wolfProfile.currentHealthStatus}
            </div>
          </div>

          {milestones.length > 0 && (
            <div>
              <div
                style={{
                  fontSize: '0.78rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: 'var(--sage-300)',
                  fontWeight: 700,
                }}
              >
                Rehabilitation Milestones
              </div>
              <ul className="milestone-list">
                {milestones.map((m, idx) => (
                  <li key={idx} className="milestone-item">
                    {m.completed ? (
                      <CheckCircle2 size={15} color="#76c893" />
                    ) : (
                      <Circle size={15} color="#9bb5a5" />
                    )}
                    <span style={{ opacity: m.completed ? 1 : 0.72 }}>{m.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </motion.aside>
      </div>
    </section>
  );
}
