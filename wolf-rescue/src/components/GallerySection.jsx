import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, Maximize2, X } from 'lucide-react';

export default function GallerySection({ images }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxImage, setLightboxImage] = useState(null);

  const categories = ['All', ...Array.from(new Set(images.map((img) => img.category)))];
  const filtered =
    selectedCategory === 'All'
      ? images
      : images.filter((img) => img.category === selectedCategory);

  return (
    <section id="gallery" className="section section--white">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">
            <Camera size={14} />
            <span>Sanctuary Documentation</span>
          </span>
          <h2 className="section-title">Habitat &amp; Rehabilitation Gallery</h2>
          <p className="section-lead">
            Visual documentation of our low-stress naturalistic habitats, perimeter engineering,
            indoor recovery alcoves, and authorized staff uploads.
          </p>
        </div>

        <div className="tab-bar" role="tablist" aria-label="Gallery Category Filter">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat}
              className={`tab-btn ${selectedCategory === cat ? 'tab-btn--active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid-4">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="gallery-card"
              onClick={() => setLightboxImage(item)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setLightboxImage(item);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`View ${item.title}`}
            >
              <div style={{ position: 'relative' }}>
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="gallery-card__img"
                  loading="lazy"
                />
                <span
                  style={{
                    position: 'absolute',
                    top: '0.65rem',
                    right: '0.65rem',
                    background: 'rgba(10, 27, 19, 0.72)',
                    color: '#fff',
                    borderRadius: '999px',
                    padding: '0.35rem',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <Maximize2 size={14} />
                </span>
              </div>
              <div className="gallery-card__body">
                <div
                  style={{
                    fontSize: '0.73rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.07em',
                    color: 'var(--forest-700)',
                    marginBottom: '0.25rem',
                  }}
                >
                  {item.category}
                </div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.28rem', margin: '0 0 0.35rem' }}>
                  {item.title}
                </h3>
                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  {item.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
          >
            <motion.div
              className="modal-panel"
              style={{ maxWidth: '820px', overflow: 'hidden' }}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ position: 'relative' }}>
                <img
                  src={lightboxImage.imageUrl}
                  alt={lightboxImage.title}
                  style={{ width: '100%', maxHeight: '65vh', objectFit: 'cover' }}
                />
                <button
                  type="button"
                  onClick={() => setLightboxImage(null)}
                  aria-label="Close image lightbox"
                  style={{
                    position: 'absolute',
                    top: '0.9rem',
                    right: '0.9rem',
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    border: 'none',
                    background: 'rgba(10, 27, 19, 0.85)',
                    color: '#fff',
                    cursor: 'pointer',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <X size={18} />
                </button>
              </div>
              <div style={{ padding: '1.4rem 1.6rem' }}>
                <span className="eyebrow" style={{ marginBottom: '0.5rem' }}>
                  {lightboxImage.category}
                </span>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.7rem', margin: '0 0 0.45rem' }}>
                  {lightboxImage.title}
                </h3>
                <p style={{ margin: 0, color: 'var(--text-secondary)' }}>{lightboxImage.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
