import React, { useState, useEffect, useMemo } from 'react';
import {
  Video,
  BookOpen,
  Calendar,
  BookMarked,
  Sun,
  Images,
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowRight
} from 'lucide-react';
import {
  GALLERY_ITEMS,
  DHAMMA_VIDEOS,
  DHAMMA_DISCOURSES,
  BUDDHA_LITERATURE,
  UPOSATH_DAYS
} from '../data/trustData';
import { CornerLotusOrnament } from './CornerLotusOrnament';
import { BodhiBranchCanopy } from './BodhiBranchCanopy';
import sarnathStupaImg from '../assets/sarnath-dhamekh-stupa.jpg';

const BodhiLeafMark = () => (
  <svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M3 16 C4 8, 10 3, 17 3 C16 10, 11 16, 3 16 Z" fill="#A8BA82" stroke="#4A2E1B" strokeWidth="1.25" />
    <path d="M3 16 Q10 10 16 4" stroke="#4A2E1B" strokeWidth="0.9" />
  </svg>
);

export function GallerySection({ onNavigate }) {
  const [activeMainTab, setActiveMainTab] = useState('photos'); // 'photos' | 'videos' | 'knowledge'
  const [selectedCategory, setSelectedCategory] = useState('सभी');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const categories = useMemo(() => {
    const uniq = Array.from(new Set(GALLERY_ITEMS.map((item) => item.category).filter(Boolean)));
    return ['सभी', ...uniq];
  }, []);

  const filteredPhotos = useMemo(() => {
    if (selectedCategory === 'सभी') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % filteredPhotos.length);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + filteredPhotos.length) % filteredPhotos.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filteredPhotos.length]);

  const activeLightboxItem =
    lightboxIndex !== null && filteredPhotos[lightboxIndex]
      ? filteredPhotos[lightboxIndex]
      : null;

  const handleHashLink = (e, href) => {
    if (href.startsWith('#') && onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <section id="gallery" className="founder-sanctuary-band sanctuary-gallery-band">
      <BodhiBranchCanopy />
      <CornerLotusOrnament position="bottom-left" />
      <CornerLotusOrnament position="bottom-right" />

      <div className="founder-wide-container">
        {/* Clean Centered Sanctuary Header */}
        <div className="pillars-sanctuary-header">
          <span className="pillars-sanctuary-kicker">
            सारनाथ व प्रांतीय कार्यक्रमों की पावन झलकियाँ • उपोसथ व धम्म संदेश
          </span>
          <h2 className="pillars-sanctuary-title">
            ट्रस्ट की फोटो एवं वीडियो गैलरी
          </h2>
          <p className="pillars-roadmap-subtitle">
            बौद्ध महातीर्थों एवं ट्रस्ट के सामाजिक-शैक्षणिक अभियानों के दृश्य, ध्यान-परिचय वीडियो तथा त्रिपिटक धम्मदेशना
          </p>
        </div>

        {/* Sanctuary Pill Tabs Matching 5 Pillars Page */}
        <div className="pillars-selector-strip" role="tablist" aria-label="गैलरी अनुभाग">
          <button
            type="button"
            role="tab"
            aria-selected={activeMainTab === 'photos'}
            onClick={() => setActiveMainTab('photos')}
            className={`pillar-tab-chip ${activeMainTab === 'photos' ? 'active' : ''}`}
          >
            <Images size={16} />
            <span>फोटो गैलरी ({GALLERY_ITEMS.length})</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeMainTab === 'videos'}
            onClick={() => setActiveMainTab('videos')}
            className={`pillar-tab-chip ${activeMainTab === 'videos' ? 'active' : ''}`}
          >
            <Video size={16} />
            <span>वीडियो गैलरी ({DHAMMA_VIDEOS.length})</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeMainTab === 'knowledge'}
            onClick={() => setActiveMainTab('knowledge')}
            className={`pillar-tab-chip ${activeMainTab === 'knowledge' ? 'active' : ''}`}
          >
            <Calendar size={16} />
            <span>उपोसथ व धम्मदेशना</span>
          </button>
        </div>

        {/* TAB 1: Museum-Mat Sanctuary Photo Grid */}
        {activeMainTab === 'photos' && (
          <div className="animate-fade-in">
            <div className="gallery-filters sanctuary-subfilters" role="group" aria-label="गैलरी श्रेणी फ़िल्टर">
              {categories.map((cat) => {
                const count =
                  cat === 'सभी'
                    ? GALLERY_ITEMS.length
                    : GALLERY_ITEMS.filter((item) => item.category === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat);
                      setLightboxIndex(null);
                    }}
                    className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                  >
                    {cat} ({count})
                  </button>
                );
              })}
            </div>

            <div className="sanctuary-gallery-grid">
              {filteredPhotos.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="sanctuary-photo-card"
                >
                  <div className="sanctuary-card-photo-mat sanctuary-photo-mat-43">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = item.fallbackImage || sarnathStupaImg;
                      }}
                    />
                    <span className="sanctuary-photo-hover-zoom" aria-hidden="true">
                      <ZoomIn size={15} />
                    </span>
                  </div>

                  <div className="sanctuary-photo-body">
                    <div className="sanctuary-card-kicker-row">
                      <BodhiLeafMark />
                      <span className="sanctuary-card-kicker">{item.category}</span>
                    </div>
                    <h3 className="sanctuary-photo-title">{item.title}</h3>
                    <p className="sanctuary-photo-desc">{item.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: Matted Sanctuary Video Cards */}
        {activeMainTab === 'videos' && (
          <div className="animate-fade-in gallery-videos-grid">
            {DHAMMA_VIDEOS.map((vid) => (
              <article key={vid.id} className="sanctuary-video-card">
                <div className="sanctuary-video-mat">
                  <video
                    src={vid.videoUrl}
                    controls
                    poster={vid.poster || sarnathStupaImg}
                    preload="metadata"
                  >
                    आपका ब्राउज़र वीडियो सपोर्ट नहीं करता।
                  </video>
                </div>

                <div className="sanctuary-video-body">
                  <div className="sanctuary-card-kicker-row">
                    <BodhiLeafMark />
                    <span className="sanctuary-card-kicker">{vid.speaker} • {vid.duration}</span>
                  </div>
                  <h3 className="sanctuary-video-title">{vid.title}</h3>
                  <p className="sanctuary-video-desc">{vid.desc}</p>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* TAB 3: Uposath & Discourses */}
        {activeMainTab === 'knowledge' && (
          <div className="animate-fade-in">
            <div className="gallery-uposath-card" style={{ marginBottom: '2rem' }}>
              <div className="gallery-subhead-kicker">
                <Calendar size={20} />
                <span>मासिक उपोसथ दिवस एवं अष्टांग शील साधना</span>
              </div>
              <h3 className="gallery-subhead-title">उपोसथ साधना कैलेंडर (RBJJT Sarnath)</h3>
              <p className="gallery-subhead-desc">
                तथागत बुद्ध के धम्म मार्ग पर चलने वाले प्रत्येक उपासक व उपासिका के लिए माह के चार पावन दिन उपोसथ शील धारण करना परम कल्याणकारी माना गया है:
              </p>

              <div className="gallery-uposath-grid">
                {UPOSATH_DAYS.map((uposath, idx) => (
                  <div key={idx} className="gallery-uposath-item">
                    <div className="gallery-uposath-item-head">
                      <Sun size={16} color="var(--color-gold)" />
                      <h4>{uposath.phase}</h4>
                    </div>
                    <span className="gallery-uposath-tithi">
                      {uposath.tithi} • {uposath.rule}
                    </span>
                    <p>{uposath.benefit}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="gallery-discourses-grid">
              {DHAMMA_DISCOURSES.map((disc) => (
                <article key={disc.id} className="gallery-discourse-card">
                  <div className="gallery-discourse-head">
                    <span className="gallery-theme-pill">☸ {disc.theme}</span>
                    <span className="gallery-source-tag">{disc.source}</span>
                  </div>

                  <h3 className="gallery-discourse-title">{disc.sutta}</h3>
                  <div className="gallery-pali-quote">{disc.pali}</div>

                  <div>
                    <strong className="gallery-meaning-label">📖 पावन हिंदी भावार्थ:</strong>
                    <p className="gallery-meaning-text">{disc.meaning}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="gallery-literature-card" style={{ marginBottom: 0 }}>
              <div className="gallery-subhead-kicker">
                <BookMarked size={20} />
                <span>{BUDDHA_LITERATURE.badge}</span>
              </div>
              <h3 className="gallery-subhead-title">{BUDDHA_LITERATURE.title}</h3>
              <p className="gallery-subhead-desc">{BUDDHA_LITERATURE.desc}</p>

              <div className="gallery-literature-grid">
                {BUDDHA_LITERATURE.volumes.map((item, idx) => (
                  <div key={idx} className="gallery-volume-card">
                    <span className="gallery-vol-badge">{item.vol}</span>
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="gallery-book-cta-row">
                <a
                  href="#vandana"
                  onClick={(e) => handleHashLink(e, '#vandana')}
                  className="btn btn-gold"
                >
                  <BookOpen size={16} />
                  <span>दैनिक बुद्ध वंदना व परित्राण पाठ डिजिटल ग्रंथ पढ़ें</span>
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* High-Res Lightbox Modal */}
      {activeLightboxItem && (
        <div
          className="gallery-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div className="gallery-lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="gallery-lightbox-close"
              onClick={() => setLightboxIndex(null)}
              aria-label="बंद करें"
            >
              <X size={20} />
            </button>

            <div className="gallery-lightbox-media">
              {filteredPhotos.length > 1 && (
                <button
                  type="button"
                  className="gallery-lightbox-nav gallery-lightbox-prev"
                  onClick={() =>
                    setLightboxIndex((prev) => (prev - 1 + filteredPhotos.length) % filteredPhotos.length)
                  }
                  aria-label="पिछला चित्र"
                >
                  <ChevronLeft size={22} />
                </button>
              )}

              <img
                src={activeLightboxItem.image}
                alt={activeLightboxItem.title}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = activeLightboxItem.fallbackImage || sarnathStupaImg;
                }}
              />

              {filteredPhotos.length > 1 && (
                <button
                  type="button"
                  className="gallery-lightbox-nav gallery-lightbox-next"
                  onClick={() => setLightboxIndex((prev) => (prev + 1) % filteredPhotos.length)}
                  aria-label="अगला चित्र"
                >
                  <ChevronRight size={22} />
                </button>
              )}
            </div>

            <div className="gallery-lightbox-footer">
              <div className="gallery-lightbox-meta">
                <span className="gallery-cat-tag">{activeLightboxItem.category}</span>
                <span className="gallery-lightbox-counter">
                  {lightboxIndex + 1} / {filteredPhotos.length}
                </span>
              </div>
              <h3>{activeLightboxItem.title}</h3>
              <p>{activeLightboxItem.desc}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
