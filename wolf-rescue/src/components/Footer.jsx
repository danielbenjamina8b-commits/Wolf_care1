import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Mail, MapPin, PhoneCall, Shield, Trees, X } from 'lucide-react';

export default function Footer({ onOpenAdmin }) {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.85rem' }}>
              <Trees size={22} color="#a7bfae" />
              <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', color: '#fff' }}>
                Wolf Haven Sanctuary
              </strong>
            </div>
            <p style={{ fontSize: '0.9rem', margin: '0 0 0.9rem' }}>
              A dedicated Wolf Rescue &amp; Rehabilitation Center prioritizing wild animal dignity,
              protected-contact safety, veterinary medicine, and strict statutory compliance.
            </p>
            <button type="button" className="btn btn--ghost-light btn--sm" onClick={onOpenAdmin}>
              Staff Admin Portal
            </button>
          </div>

          <div>
            <h4 className="footer__heading">Wildlife Welfare Principles</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.45rem', fontSize: '0.88rem' }}>
              <li>Wild wolves are never domestic pets</li>
              <li>Zero unsupervised or public direct contact</li>
              <li>Species-appropriate veterinary nutrition</li>
              <li>Low-noise, spacious naturalistic habitats</li>
              <li>Full statutory forest department oversight</li>
            </ul>
          </div>

          <div>
            <h4 className="footer__heading">Contact &amp; Emergency Vet</h4>
            <div style={{ display: 'grid', gap: '0.65rem', fontSize: '0.88rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                <MapPin size={16} style={{ marginTop: '0.2rem', flexShrink: 0 }} />
                <span>Tamil Nadu Wildlife Care Zone (Illustrative Address — Subject to Forest Dept Approval)</span>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <Mail size={16} style={{ flexShrink: 0 }} />
                <span>care@wolfhavensanctuary.example.org</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  gap: '0.5rem',
                  alignItems: 'flex-start',
                  background: 'rgba(184, 132, 60, 0.16)',
                  padding: '0.65rem 0.8rem',
                  borderRadius: '10px',
                  color: '#f8e3bc',
                }}
              >
                <PhoneCall size={16} style={{ marginTop: '0.2rem', flexShrink: 0 }} />
                <span>
                  <strong>24/7 Emergency Vet (Demo):</strong> +91-44-0000-0911
                </span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="footer__heading">Legal Compliance Disclaimer</h4>
            <p style={{ fontSize: '0.84rem', margin: '0 0 0.85rem' }}>
              This platform documents wildlife care protocols and fictional demonstration records.
              No rescue, possession, transport, or sanctuary operation may proceed without prior
              authorization under the Wildlife (Protection) Act, 1972 and Tamil Nadu Forest
              Department permissions.
            </p>
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#d6e7dc',
                textDecoration: 'underline',
                cursor: 'pointer',
                padding: 0,
                fontSize: '0.86rem',
              }}
            >
              Read Sanctuary Privacy Policy
            </button>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            &copy; {new Date().getFullYear()} Wolf Rescue &amp; Rehabilitation Center. All rights
            reserved.
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
            <Shield size={14} />
            <span>Protected-Contact Wildlife Sanctuary Framework</span>
          </span>
        </div>
      </div>

      <AnimatePresence>
        {privacyOpen && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPrivacyOpen(false)}
          >
            <motion.div
              className="modal-panel modal-panel--narrow"
              style={{ padding: '1.6rem' }}
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', margin: 0 }}>
                  Sanctuary Privacy &amp; Data Policy
                </h3>
                <button
                  type="button"
                  onClick={() => setPrivacyOpen(false)}
                  aria-label="Close privacy policy"
                  style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
                >
                  <X size={20} />
                </button>
              </div>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                Visitor safety acknowledgement submissions (<code>visitor_records</code>) are
                collected solely for sanctuary safety compliance and emergency accountability.
                Access to visitor records, staff directories, daily care logs, and veterinary
                medical records is restricted via Firebase Authentication and Firestore Security
                Rules to authorized sanctuary personnel only.
              </p>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                Public users cannot query or view other visitors’ records or confidential clinical
                veterinary records.
              </p>
              <button
                type="button"
                className="btn btn--primary btn--sm"
                onClick={() => setPrivacyOpen(false)}
              >
                Close Policy
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
