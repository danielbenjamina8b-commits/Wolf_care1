import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertOctagon,
  ChevronDown,
  Droplets,
  HeartPulse,
  Stethoscope,
  Utensils,
} from 'lucide-react';

const DIET_PILLARS = [
  {
    title: 'Professionally Formulated Species-Appropriate Diet',
    body: 'Rations are designed specifically for wild canid physiology by a wildlife nutritionist and veterinarian—never improvised household diets.',
  },
  {
    title: 'Veterinary-Approved Meat & Nutritional Supplementation',
    body: 'Balanced whole-prey/approved skeletal meat, organ proportions, calcium-phosphorus ratios, and trace minerals calibrated to seasonal metabolism.',
  },
  {
    title: 'Fresh Drinking Water & Hydration Tracking',
    body: 'Clean, temperature-checked drinking water continuously available at multiple shaded points, scrubbed and logged twice daily.',
  },
  {
    title: 'Nutritional & Body Condition Monitoring',
    body: 'Weekly remote visual body-condition scoring (1–9 scale), stool quality logs, and gradual caloric adjustments during recovery.',
  },
];

const VET_PILLARS = [
  {
    title: 'Regular Veterinary Examinations',
    body: 'Scheduled visual gait assessments, quarantine intake workups, and sedated comprehensive exams only when clinically indicated.',
  },
  {
    title: 'Parasite Prevention',
    body: 'Routine fecal flotation screening and targeted endo-/ectoparasite prophylaxis dosed accurately to wildlife weight estimates.',
  },
  {
    title: 'Dental Health Management',
    body: 'Inspection for fractured canines or wear from prior cage-biting trauma, paired with appropriate natural bone-chewing enrichment.',
  },
  {
    title: 'Vaccination & Preventive Care',
    body: 'Core wildlife-safe rabies, distemper, and parvovirus preventive schedules determined strictly by the attending wildlife veterinarian.',
  },
];

export default function DietVetSection() {
  const [activeTab, setActiveTab] = useState('diet');
  const [openIndex, setOpenIndex] = useState(0);

  const items = activeTab === 'diet' ? DIET_PILLARS : VET_PILLARS;

  return (
    <section id="diet-vet" className="section section--white">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">
            <Stethoscope size={14} />
            <span>Section 6 · Clinical Nutrition &amp; Medicine</span>
          </span>
          <h2 className="section-title">Diet &amp; Veterinary Care</h2>
          <p className="section-lead">
            Wild wolves have specialized carnivorous metabolic needs and require preventive
            veterinary oversight tailored to wild canids rather than domestic pets.
          </p>
        </div>

        <div className="tab-bar" role="tablist" aria-label="Diet and Veterinary Tabs">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'diet'}
            className={`tab-btn ${activeTab === 'diet' ? 'tab-btn--active' : ''}`}
            onClick={() => {
              setActiveTab('diet');
              setOpenIndex(0);
            }}
          >
            <Utensils size={15} style={{ marginRight: '0.4rem', verticalAlign: '-2px' }} />
            Species-Appropriate Diet
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'vet'}
            className={`tab-btn ${activeTab === 'vet' ? 'tab-btn--active' : ''}`}
            onClick={() => {
              setActiveTab('vet');
              setOpenIndex(0);
            }}
          >
            <HeartPulse size={15} style={{ marginRight: '0.4rem', verticalAlign: '-2px' }} />
            Veterinary Care &amp; Prevention
          </button>
        </div>

        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div style={{ display: 'grid', gap: '0.75rem' }}>
            {items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.title} className="accordion-item">
                  <button
                    type="button"
                    className="accordion-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  >
                    <span>{item.title}</span>
                    <ChevronDown
                      size={18}
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                        flexShrink: 0,
                      }}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div className="accordion-content">{item.body}</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div style={{ display: 'grid', gap: '1.25rem' }}>
            <div className="card card--beige">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <span className="icon-box" style={{ marginBottom: 0 }}>
                  <Droplets size={20} />
                </span>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.45rem', margin: 0 }}>
                  Clinical Monitoring Standards
                </h3>
              </div>
              <p style={{ color: 'var(--text-secondary)', margin: '0 0 0.85rem', fontSize: '0.94rem' }}>
                Every feeding ration, water refill, fecal score, dental check, and medication dose
                is recorded in protected Firestore logs accessible exclusively to authorized
                veterinary and caretaker staff.
              </p>
              <ul style={{ margin: 0, paddingLeft: '1.15rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                <li>Body condition &amp; hydration tracked daily via non-invasive observation</li>
                <li>Quarantine &amp; parasite clearance completed before habitat expansion</li>
                <li>Medication dosages calculated strictly by wildlife veterinary staff</li>
              </ul>
            </div>

            <div className="callout callout--legal" style={{ marginTop: 0 }} role="alert">
              <AlertOctagon size={22} style={{ flexShrink: 0, marginTop: '0.15rem' }} />
              <div style={{ fontSize: '0.9rem' }}>
                <strong>Critical Nutrition Safeguard:</strong> Never feed generic commercial dog
                food or table scraps as a default wolf diet. High-starch domestic kibble causes
                malabsorption, nutritional deficiencies, and severe gastrointestinal distress in
                wild wolves.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
