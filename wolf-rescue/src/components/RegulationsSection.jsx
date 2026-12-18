import React from 'react';
import { ExternalLink, Gavel, Scale, ShieldAlert } from 'lucide-react';
import { REGULATORY_LINKS } from '../data/sampleData';

const COMPLIANCE_CHECKLIST = [
  {
    title: 'Verify Wildlife (Protection) Act, 1972 (as amended)',
    text: 'Wild wolves (Canis lupus) are strictly protected under statutory wildlife schedules in India. Confirm exact schedule status, rescue provisions, and prohibited activities under the Act before any action.',
  },
  {
    title: 'Consult the Tamil Nadu Forest Department',
    text: 'Coordinate directly with the Chief Wildlife Warden and Tamil Nadu Forest Department jurisdiction officers prior to facility planning, intake, or rehabilitation operations.',
  },
  {
    title: 'Verify Rescue, Possession, Transport & Facility Permits',
    text: 'Obtain explicit written statutory permissions covering wildlife rescue, temporary or long-term custody, interstate or district transport, and approved rescue-center recognition.',
  },
  {
    title: 'Fulfill All Competent Authority Conditions',
    text: 'Verify enclosure specifications, veterinary staffing mandates, reporting schedules, and audit inspections imposed by MoEFCC, CZA, or State Wildlife authorities.',
  },
];

export default function RegulationsSection() {
  return (
    <section id="regulations" className="section section--beige">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">
            <Scale size={14} />
            <span>Section 9 · Legal Compliance (India / Tamil Nadu)</span>
          </span>
          <h2 className="section-title">Wildlife Regulations &amp; Statutory Authorization</h2>
          <p className="section-lead">
            Private individuals cannot legally assume they may keep, rescue, or house a wild wolf.
            Every stage of rescue, transport, and sanctuary care requires formal government
            authorization.
          </p>
        </div>

        <div className="callout callout--legal" style={{ marginTop: 0, marginBottom: '2rem' }} role="alert">
          <ShieldAlert size={26} style={{ flexShrink: 0, marginTop: '0.15rem' }} />
          <div>
            <h3 style={{ margin: '0 0 0.35rem', fontSize: '1.12rem' }}>
              Mandatory Authorization Notice: Do Not Operate Without Legal Permissions
            </h3>
            <p style={{ margin: 0, fontSize: '0.94rem' }}>
              This facility framework must <strong>not operate</strong> without valid, verified
              legal authorization from the Tamil Nadu Forest Department and all competent wildlife
              authorities under the Wildlife (Protection) Act, 1972, as amended. Private home
              keeping of a wolf is unlawful and unsafe.
            </p>
          </div>
        </div>

        <div className="grid-2" style={{ marginBottom: '2.2rem' }}>
          {COMPLIANCE_CHECKLIST.map((item) => (
            <article key={item.title} className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.5rem' }}>
                <Gavel size={18} color="#173b2c" />
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.38rem', margin: 0 }}>
                  {item.title}
                </h3>
              </div>
              <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                {item.text}
              </p>
            </article>
          ))}
        </div>

        <div className="card">
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.55rem', margin: '0 0 0.85rem' }}>
            Official Government &amp; Statutory Resources
          </h3>
          <div className="grid-3">
            {REGULATORY_LINKS.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="card card--beige"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '0.6rem',
                  transition: 'transform 0.18s ease',
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: '0.5rem',
                      fontWeight: 700,
                      color: 'var(--forest-800)',
                      marginBottom: '0.4rem',
                    }}
                  >
                    <span>{link.label}</span>
                    <ExternalLink size={15} style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                  </div>
                  <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    {link.description}
                  </p>
                </div>
                <span style={{ fontSize: '0.76rem', color: 'var(--forest-700)', fontWeight: 600 }}>
                  {link.url}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
