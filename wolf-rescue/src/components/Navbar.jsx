import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Lock, Menu, ShieldCheck, Trees, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Enclosure', href: '#enclosure' },
  { label: 'Living Space', href: '#living-space' },
  { label: 'Daily Routine', href: '#daily-routine' },
  { label: 'Enrichment', href: '#enrichment' },
  { label: 'Diet & Vet', href: '#diet-vet' },
  { label: 'Safety', href: '#safety' },
  { label: 'Staff & Visitors', href: '#staff-visitors' },
  { label: 'Regulations', href: '#regulations' },
  { label: 'Gallery', href: '#gallery' },
];

export default function Navbar({
  onOpenAdmin,
  currentUser,
  isAuthorizedStaff,
  isDemoMode,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <a
            href="#home"
            className="navbar__brand"
            onClick={(e) => handleLinkClick(e, '#home')}
          >
            <span className="navbar__logo" aria-hidden="true">
              <Trees size={20} />
            </span>
            <span>
              <span className="navbar__title">Wolf Haven Sanctuary</span>
              <span className="navbar__subtitle">
                Rescue &amp; Wildlife Rehabilitation
              </span>
            </span>
          </a>

          <nav className="navbar__links" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="navbar__link"
                onClick={(e) => handleLinkClick(e, item.href)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="navbar__actions">
            <button
              type="button"
              className="btn btn--ochre btn--sm"
              onClick={onOpenAdmin}
            >
              {currentUser ? <ShieldCheck size={15} /> : <Lock size={15} />}
              <span>
                {currentUser
                  ? isAuthorizedStaff
                    ? 'Admin Portal'
                    : 'ID Status'
                  : isDemoMode
                  ? 'Staff Portal'
                  : 'Login / Create ID'}
              </span>
            </button>

            <button
              type="button"
              className="navbar__menu-btn"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className="mobile-drawer__top">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <Trees size={22} />
                <strong>Wolf Haven Sanctuary</strong>
              </div>
              <button
                type="button"
                className="navbar__menu-btn"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
              >
                <X size={20} />
              </button>
            </div>

            <nav className="mobile-drawer__nav">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="mobile-drawer__link"
                  onClick={(e) => handleLinkClick(e, item.href)}
                >
                  <span>{item.label}</span>
                  <span style={{ opacity: 0.6 }}>→</span>
                </a>
              ))}
            </nav>

            <button
              type="button"
              className="btn btn--ochre"
              onClick={() => {
                setMobileOpen(false);
                onOpenAdmin();
              }}
            >
              <Lock size={16} />
              <span>
                {currentUser ? 'Open Staff Portal' : 'Staff Login / Create ID'}
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
