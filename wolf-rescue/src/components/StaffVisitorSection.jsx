import React, { useState } from 'react';
import {
  AlertCircle,
  CameraOff,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  HeartHandshake,
  ShieldBan,
  Users,
  VolumeX,
  Wrench,
} from 'lucide-react';
import { useToast } from '../context/ToastContext';

const STAFF_ROLES = [
  {
    role: 'Wildlife Veterinarian',
    icon: HeartHandshake,
    responsibility:
      'Leads medical diagnostics, vaccination, parasite control, nutrition formulation, and emergency immobilization.',
  },
  {
    role: 'Qualified Animal Behavior Specialist',
    icon: Eye,
    responsibility:
      'Monitors stress indicators, guides decompression pacing, and approves low-stress enrichment plans.',
  },
  {
    role: 'Trained Wildlife Caretakers',
    icon: Users,
    responsibility:
      'Execute daily water/feeding hatches, sanitation, double-gate locking checks, and remote observation logs.',
  },
  {
    role: 'Facility Maintenance Personnel',
    icon: Wrench,
    responsibility:
      'Inspect perimeter mesh tension, buried aprons, HVAC/ventilation units, solar CCTV links, and gate latches.',
  },
];

const VISITOR_RULES = [
  { icon: ShieldBan, text: 'No feeding — strictly prohibited to protect species-specific diet and safety.' },
  { icon: ShieldBan, text: 'No touching — direct physical access to the wolf is never permitted.' },
  { icon: VolumeX, text: 'No shouting or tapping on barriers — silence preserves wolf welfare.' },
  { icon: AlertCircle, text: 'No entering restricted areas, service corridors, or airlock zones.' },
  { icon: CameraOff, text: 'No flash photography or drone use near the habitat perimeter.' },
  { icon: Eye, text: 'Maintain a safe observation distance at designated screened viewing hides only.' },
];

export default function StaffVisitorSection({ onSubmitVisitorRecord }) {
  const { showToast } = useToast();
  const [form, setForm] = useState({
    visitorName: '',
    visitDate: new Date().toISOString().split('T')[0],
    visitorCount: 1,
    safetyAcknowledgement: false,
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.visitorName.trim() || form.visitorName.trim().length < 2) {
      showToast('Please enter a valid visitor or observer name.', 'error');
      return;
    }
    if (!form.safetyAcknowledgement) {
      showToast('You must acknowledge all wildlife safety rules before registering.', 'error');
      return;
    }

    setSubmitting(true);
    try {
      await onSubmitVisitorRecord({
        visitorName: form.visitorName.trim(),
        visitDate: form.visitDate,
        visitorCount: Number(form.visitorCount) || 1,
        safetyAcknowledgement: true,
      });
      showToast('Visitor safety acknowledgement logged successfully.', 'success');
      setForm({
        visitorName: '',
        visitDate: new Date().toISOString().split('T')[0],
        visitorCount: 1,
        safetyAcknowledgement: false,
      });
    } catch (err) {
      showToast(err.message || 'Unable to save visitor acknowledgement.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="staff-visitors" className="section section--white">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">
            <Users size={14} />
            <span>Section 8 · Operations &amp; Public Boundaries</span>
          </span>
          <h2 className="section-title">Staff Roles &amp; Visitor Guidance</h2>
          <p className="section-lead">
            Rehabilitation depends on specialized multidisciplinary staff and strict visitor
            boundaries. Visitors must never be given direct access to the wolf.
          </p>
        </div>

        <div className="grid-4" style={{ marginBottom: '2.5rem' }}>
          {STAFF_ROLES.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.role} className="card card--beige">
                <span className="icon-box">
                  <Icon size={20} />
                </span>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', margin: '0 0 0.45rem' }}>
                  {item.role}
                </h3>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  {item.responsibility}
                </p>
              </article>
            );
          })}
        </div>

        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div className="card">
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', margin: '0 0 0.75rem' }}>
              Mandatory Visitor Conduct Rules
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', margin: '0 0 1.2rem' }}>
              Authorized educational or official inspection visitors must remain outside
              containment buffers at all times.
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.75rem' }}>
              {VISITOR_RULES.map((rule) => {
                const Icon = rule.icon;
                return (
                  <li
                    key={rule.text}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.7rem',
                      padding: '0.75rem 0.9rem',
                      background: 'var(--beige-50)',
                      borderRadius: '10px',
                      fontSize: '0.91rem',
                    }}
                  >
                    <Icon size={18} color="#992e2e" style={{ flexShrink: 0, marginTop: '0.15rem' }} />
                    <span>{rule.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="card card--beige">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
              <ClipboardCheck size={20} color="#173b2c" />
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', margin: 0 }}>
                Visitor Safety Acknowledgement Log
              </h3>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: '0 0 1.2rem' }}>
              Authorized observers and inspection guests must sign the safety acknowledgement prior
              to entering outer sanctuary grounds (stored in <code>visitor_records</code>).
            </p>

            <form onSubmit={handleSubmit} className="form-grid">
              <div className="form-field">
                <label htmlFor="visitorName">Visitor / Organization Name</label>
                <input
                  id="visitorName"
                  type="text"
                  className="form-control"
                  placeholder="e.g., Dr. Priya Nair — Wildlife Inspector"
                  value={form.visitorName}
                  onChange={(e) => setForm({ ...form, visitorName: e.target.value })}
                  required
                />
              </div>

              <div className="grid-2" style={{ gap: '0.9rem' }}>
                <div className="form-field">
                  <label htmlFor="visitDate">Visit Date</label>
                  <input
                    id="visitDate"
                    type="date"
                    className="form-control"
                    value={form.visitDate}
                    onChange={(e) => setForm({ ...form, visitDate: e.target.value })}
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="visitorCount">Visitor Count</label>
                  <input
                    id="visitorCount"
                    type="number"
                    min={1}
                    max={20}
                    className="form-control"
                    value={form.visitorCount}
                    onChange={(e) => setForm({ ...form, visitorCount: e.target.value })}
                    required
                  />
                </div>
              </div>

              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={form.safetyAcknowledgement}
                  onChange={(e) =>
                    setForm({ ...form, safetyAcknowledgement: e.target.checked })
                  }
                />
                <span>
                  I confirm that I will maintain safe observation distances, never feed or
                  touch wildlife, avoid flash photography or shouting, and never enter
                  staff-only containment zones.
                </span>
              </label>

              <button type="submit" className="btn btn--primary" disabled={submitting}>
                {submitting ? <span className="spinner" /> : <CheckCircle2 size={17} />}
                <span>{submitting ? 'Submitting Log...' : 'Submit Safety Acknowledgement'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
