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
  ArrowRight,
  Upload
} from 'lucide-react';
import {
  DHAMMA_DISCOURSES,
  BUDDHA_LITERATURE,
  UPOSATH_DAYS
} from '../data/trustData';
import sarnathStupaImg from '../assets/sarnath-dhamekh-stupa.jpg';
import {
  useLivePortalData,
  getMediaBlobUrl,
  parseVideoSource
} from '../utils/livePortalStore';

function LiveVideoPlayer({ video }) {
  const [blobSrc, setBlobSrc] = useState(null);

  useEffect(() => {
    let active = true;
    let objectUrl = null;
    if (video.mediaKey) {
      getMediaBlobUrl(video.mediaKey).then((url) => {
        if (active && url) {
          objectUrl = url;
          setBlobSrc(url);
        }
      });
    }
    return () => {
      active = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [video.mediaKey]);

  const parsed = parseVideoSource(video.videoUrl);
  if (parsed.kind === 'youtube' && !video.mediaKey) {
    return (
      <iframe
        src={parsed.src}
        title={video.title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="fixed-video-iframe"
      />
    );
  }

  const finalSrc = blobSrc || parsed.src;
  return (
    <video
      src={finalSrc}
      controls
      poster={video.poster || sarnathStupaImg}
      preload="metadata"
      className="fixed-video-el"
    >
      आपका ब्राउज़र वीडियो सपोर्ट नहीं करता।
    </video>
  );
}

export function GallerySection({ onNavigate, onOpenAdminPanel }) {
  const { photos, videos } = useLivePortalData();
  const [activeMainTab, setActiveMainTab] = useState('photos'); // 'photos' | 'videos' | 'knowledge'
  const [selectedCategory, setSelectedCategory] = useState('सभी');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const categories = useMemo(() => {
    const uniq = Array.from(new Set(photos.map((item) => item.category).filter(Boolean)));
    return ['सभी', ...uniq];
  }, [photos]);

  const filteredPhotos = useMemo(() => {
    if (selectedCategory === 'सभी') return photos;
    return photos.filter((item) => item.category === selectedCategory);
  }, [selectedCategory, photos]);

  // Reset selected category gracefully if custom photos change
  useEffect(() => {
    if (selectedCategory !== 'सभी' && !categories.includes(selectedCategory)) {
      setSelectedCategory('सभी');
    }
  }, [categories, selectedCategory]);

  // Keyboard support for Photo Lightbox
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
    <section id="gallery" className="section section-alt fixed-gallery-section">
      <div className="container">
        <div className="fixed-section-bar">
          <div>
            <h2 className="fixed-section-heading">ट्रस्ट फ़ोटो व वीडियो गैलरी</h2>
            <p className="fixed-section-sub">
              सारनाथ व प्रांतीय कार्यक्रमों की लाइव अपलोड की गई तस्वीरें, वीडियो एवं धम्म संदेश
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenAdminPanel && onOpenAdminPanel('media')}
            className="btn btn-gold btn-sm"
          >
            <Upload size={14} />
            <span>फ़ोटो / वीडियो अपलोड करें</span>
          </button>
        </div>

        {/* Fixed 3 Clean Tabs */}
        <div className="gallery-main-tabs" role="tablist" aria-label="गैलरी अनुभाग">
          <button
            type="button"
            role="tab"
            aria-selected={activeMainTab === 'photos'}
            onClick={() => setActiveMainTab('photos')}
            className={`btn ${activeMainTab === 'photos' ? 'btn-gold' : 'btn-outline'} gallery-tab-btn`}
          >
            <Images size={17} />
            <span>फ़ोटो गैलरी ({photos.length})</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeMainTab === 'videos'}
            onClick={() => setActiveMainTab('videos')}
            className={`btn ${activeMainTab === 'videos' ? 'btn-gold' : 'btn-outline'} gallery-tab-btn`}
          >
            <Video size={17} />
            <span>वीडियो गैलरी ({videos.length})</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeMainTab === 'knowledge'}
            onClick={() => setActiveMainTab('knowledge')}
            className={`btn ${activeMainTab === 'knowledge' ? 'btn-gold' : 'btn-outline'} gallery-tab-btn`}
          >
            <Calendar size={17} />
            <span>उपोसथ व धम्मदेशना</span>
          </button>
        </div>

        {/* TAB 1: Fixed Real-Time Photo Grid */}
        {activeMainTab === 'photos' && (
          <div>
            <div className="gallery-filters" role="group" aria-label="गैलरी श्रेणी फ़िल्टर">
              {categories.map((cat) => {
                const count =
                  cat === 'सभी'
                    ? photos.length
                    : photos.filter((item) => item.category === cat).length;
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

            <div className="gallery-photo-grid">
              {filteredPhotos.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="gallery-photo-card"
                >
                  <div className="gallery-photo-media">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = item.fallbackImage || sarnathStupaImg;
                      }}
                    />
                    {item.isCustom && <span className="fixed-live-corner">लाइव नया</span>}
                    <span className="gallery-zoom-badge" aria-hidden="true">
                      <ZoomIn size={15} />
                    </span>
                  </div>

                  <div className="gallery-photo-caption">
                    <span className="gallery-cat-tag">{item.category}</span>
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: Fixed Real-Time Video Grid */}
        {activeMainTab === 'videos' && (
          <div className="gallery-videos-grid">
            {videos.map((vid) => (
              <article key={vid.id} className="video-showcase-card gallery-video-card">
                <div className="gallery-video-player-wrap">
                  <LiveVideoPlayer video={vid} />
                  {vid.isCustom && <span className="fixed-live-corner">लाइव नया</span>}
                </div>

                <div className="gallery-video-body">
                  <div className="gallery-video-meta">
                    <span className="gallery-speaker-pill">{vid.speaker}</span>
                    <span className="gallery-duration-tag">⏱ {vid.duration}</span>
                  </div>

                  <h3 className="gallery-video-title">{vid.title}</h3>
                  <p className="gallery-video-desc">{vid.desc}</p>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* TAB 3: Uposath & Discourses */}
        {activeMainTab === 'knowledge' && (
          <div>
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

      {/* High-Res Lightbox Preview */}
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
