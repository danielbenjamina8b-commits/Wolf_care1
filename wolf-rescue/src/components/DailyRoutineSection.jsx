import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Info, UserCheck } from 'lucide-react';
import { DAILY_ROUTINE_SCHEDULE } from '../data/sampleData';

export default function DailyRoutineSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const currentSlot = DAILY_ROUTINE_SCHEDULE[selectedIndex];

  return (
    <section id="daily-routine" className="section section--beige">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">
            <Clock size={14} />
            <span>Section 4 · Predictable Rhythm</span>
          </span>
          <h2 className="section-title">Daily Recovery Routine</h2>
          <p className="section-lead">
            Predictable, low-stress daily rhythms help a rescued wolf decompress and build
            confidence. Select any time slot below to inspect its welfare purpose and
            protected-contact supervision protocol.
          </p>
        </div>

        <div className="timeline-grid">
          <div className="timeline-list" role="listbox" aria-label="Daily Sanctuary Schedule">
            {DAILY_ROUTINE_SCHEDULE.map((slot, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={slot.time}
                  type="button"
                  role="option"
                  aria-selected={active}
                  className={`timeline-slot ${active ? 'timeline-slot--active' : ''}`}
                  onClick={() => setSelectedIndex(idx)}
                >
                  <span className="timeline-slot__time">{slot.time}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>{slot.title}</div>
                    <div
                      style={{
                        fontSize: '0.78rem',
                        opacity: active ? 0.85 : 0.7,
                      }}
                    >
                      {slot.phase}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <motion.div
            key={currentSlot.time}
            className="card"
            initial={{ opacity: 0.7, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1.25rem',
              alignSelf: 'start',
              position: 'sticky',
              top: '96px',
            }}
          >
            <div>
              <span className="eyebrow" style={{ marginBottom: '0.75rem' }}>
                <Clock size={12} />
                <span>
                  {currentSlot.time} · {currentSlot.phase}
                </span>
              </span>

              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.85rem',
                  margin: '0 0 0.8rem',
                }}
              >
                {currentSlot.title}
              </h3>

              <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', margin: '0 0 1.25rem' }}>
                {currentSlot.description}
              </p>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  padding: '0.85rem 1rem',
                  background: 'var(--beige-100)',
                  borderRadius: '10px',
                  fontSize: '0.9rem',
                }}
              >
                <UserCheck size={18} color="#173b2c" />
                <span>
                  <strong>Supervising Lead:</strong> {currentSlot.lead}
                </span>
              </div>
            </div>

            <div className="callout callout--warning" style={{ marginTop: 0 }}>
              <Info size={19} style={{ flexShrink: 0, marginTop: '0.15rem' }} />
              <div style={{ fontSize: '0.88rem' }}>
                <strong>Illustrative Schedule Notice:</strong> This timeline is an illustrative
                sanctuary model only. Actual feeding intervals, rest windows, and clinical checks
                must be individually adjusted by the attending wildlife veterinarian and qualified
                animal behavior specialist based on the wolf’s health and stress cues.
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
