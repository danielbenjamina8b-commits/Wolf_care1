import React from 'react';
import { motion } from 'framer-motion';
import { PhoneCall, ShieldAlert, ShieldCheck } from 'lucide-react';
import { SAFETY_PROTOCOLS } from '../data/sampleData';

export default function SafetyProtocolsSection() {
  return (
    <section id="safety" className="section section--beige">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">
            <ShieldAlert size={14} />
            <span>Section 7 · Protected-Contact Standard</span>
          </span>
          <h2 className="section-title">Handling &amp; Safety Protocols</h2>
          <p className="section-lead">
            Protected-contact management safeguards both the wild wolf and sanctuary personnel by
            eliminating unnecessary physical proximity and preparing clear emergency responses.
          </p>
        </div>

        <div className="grid-3">
          {SAFETY_PROTOCOLS.map((protocol, idx) => (
            <motion.article
              key={protocol.title}
              className="card"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: idx * 0.03 }}
            >
              <span className="icon-box">
                <ShieldCheck size={19} />
              </span>
              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.35rem',
                  margin: '0 0 0.45rem',
                }}
              >
                {protocol.title}
              </h3>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                {protocol.detail}
              </p>
            </motion.article>
          ))}
        </div>

        <div className="callout callout--forest">
          <PhoneCall size={22} style={{ flexShrink: 0, marginTop: '0.15rem' }} />
          <div>
            <strong>Developed Exclusively by Qualified Wildlife Professionals:</strong> All
            restraint, shift-gate, isolation, and escape response procedures must be authored,
            rehearsed, and signed off by qualified wildlife veterinarians and senior behavior
            specialists. <strong>24/7 Emergency Veterinary Hotline (Demo):</strong>{' '}
            +91-44-0000-0911 (Posted at all perimeter airlock gates).
          </div>
        </div>
      </div>
    </section>
  );
}
