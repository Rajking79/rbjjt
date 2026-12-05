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
  LayoutGrid,
  Sparkles
} from 'lucide-react';
import {
  GALLERY_ITEMS,
  DHAMMA_VIDEOS,
  DHAMMA_DISCOURSES,
  BUDDHA_LITERATURE,
  UPOSATH_DAYS,
  TRUST_INFO
} from '../data/trustData';
import { CornerLotusOrnament } from './CornerLotusOrnament';
import logoHD from '../assets/rbjjt-logo-hd.jpg';

export function GallerySection({ onNavigate }) {
  const [activeMainTab, setActiveMainTab] = useState('album'); // 'album' | 'grid' | 'videos' | 'knowledge'
  const [selectedCategory, setSelectedCategory] = useState('सभी');
  const [albumSpreadIdx, setAlbumSpreadIdx] = useState(1); // Start open directly on Spread 1 (Chapters 1..7), Spread 0 = Hardcover Album Cover
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [lightboxSourceList, setLightboxSourceList] = useState(GALLERY_ITEMS);

  // Pair GALLERY_ITEMS (14 items) into 7 two-page spreads + optional Front Cover spread 0
  const albumSpreads = useMemo(() => {
    const spreads = [
      {
        id: 'album-cover',
        label: 'मुख्य एल्बम आवरण',
        type: 'cover'
      }
    ];
    for (let i = 0; i < GALLERY_ITEMS.length; i += 2) {
      const leftItem = GALLERY_ITEMS[i];
      const rightItem = GALLERY_ITEMS[i + 1] || null;
      spreads.push({
        id: `spread-${Math.floor(i / 2) + 1}`,
        label: leftItem.chapterTitle || `अध्याय ${Math.floor(i / 2) + 1}`,
        type: 'pages',
        leftPageNum: i + 1,
        rightPageNum: i + 2,
        leftItem,
        rightItem
      });
    }
    return spreads;
  }, []);

  const currentSpread = albumSpreads[albumSpreadIdx] || albumSpreads[1];

  const categories = useMemo(() => {
    const uniq = Array.from(new Set(GALLERY_ITEMS.map((item) => item.category)));
    return ['सभी', ...uniq];
  }, []);

  const filteredPhotos = useMemo(() => {
    if (selectedCategory === 'सभी') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const openPhotoInLightbox = (item, sourceList = GALLERY_ITEMS) => {
    const idx = sourceList.findIndex((p) => p.id === item.id);
    setLightboxSourceList(sourceList);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % lightboxSourceList.length);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + lightboxSourceList.length) % lightboxSourceList.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, lightboxSourceList.length]);

  const activeLightboxItem =
    lightboxIndex !== null && lightboxSourceList[lightboxIndex]
      ? lightboxSourceList[lightboxIndex]
      : null;

  const handleHashLink = (e, href) => {
    if (href.startsWith('#') && onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  const renderAlbumSinglePage = (item, pageNum, sideClass) => {
    if (!item) return null;
    return (
      <div className={`a4-book-page ${sideClass} album-spread-page`}>
        <CornerLotusOrnament position={sideClass === 'a4-page-left' ? 'top-left' : 'top-right'} />

        <div className="a4-running-header">
          <span>{item.category}</span>
          <span>{item.chapterTitle || 'सचित्र ट्रस्ट स्मृति एल्बम'}</span>
        </div>

        <button
          type="button"
          onClick={() => openPhotoInLightbox(item, GALLERY_ITEMS)}
          className="album-plate-frame-btn"
          aria-label={`${item.title} को बड़े आकार में देखें`}
        >
          <div className="album-plate-mat">
            <img
              src={item.image}
              alt={item.title}
              draggable={false}
              className="album-plate-img"
              onError={(e) => {
                if (item.fallbackImage && e.target.src !== item.fallbackImage) {
                  e.target.onerror = null;
                  e.target.src = item.fallbackImage;
                }
              }}
            />
            <span className="album-plate-zoom-chip">
              <ZoomIn size={14} />
              <span>ज़ूम करें</span>
            </span>
          </div>
        </button>

        <div className="album-page-caption">
          <h3 className="album-page-title">{item.title}</h3>
          <span className="album-page-rule" aria-hidden="true"></span>
          <p className="album-page-desc">{item.desc}</p>
        </div>

        <div className="a4-page-footer">
          <span>— पृष्ठ {String(pageNum).padStart(2, '0')} —</span>
        </div>
      </div>
    );
  };

  return (
    <section id="gallery" className="vandana-book-section album-gallery-section">
      <div className="container">
        {/* Top Heritage Section Header Matching Open Book Reader */}
        <div className="vandana-book-top-head">
          <span className="vandana-book-kicker">
            <Sparkles size={14} />
            <span>सचित्र स्मृति ग्रंथ, सेवा झलकियाँ, वीडियो एवं धम्मदेशना</span>
          </span>
          <h2 className="vandana-book-main-title">
            ट्रस्ट की सचित्र गैलरी एवं स्मृति एल्बम
          </h2>
          <p className="vandana-book-subtitle">
            बौद्ध पुस्तक शैली में सजे ट्रस्ट के प्रमुख सेवा प्रकल्प, सारनाथ व पंच महातीर्थों की पावन झांकियाँ, ध्यान वीडियो एवं उपोसथ-धम्म ज्ञान
          </p>
        </div>

        {/* Clean 4-Mode Switcher Toolbar Matching Book Aesthetics */}
        <div className="gallery-main-tabs" role="tablist" aria-label="गैलरी दृश्य मोड">
          <button
            type="button"
            role="tab"
            aria-selected={activeMainTab === 'album'}
            onClick={() => setActiveMainTab('album')}
            className={`btn ${activeMainTab === 'album' ? 'btn-gold' : 'btn-outline'} gallery-tab-btn`}
          >
            <BookOpen size={17} />
            <span>सचित्र पुस्तक एल्बम</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeMainTab === 'grid'}
            onClick={() => setActiveMainTab('grid')}
            className={`btn ${activeMainTab === 'grid' ? 'btn-gold' : 'btn-outline'} gallery-tab-btn`}
          >
            <LayoutGrid size={17} />
            <span>सभी चित्र ({GALLERY_ITEMS.length})</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeMainTab === 'videos'}
            onClick={() => setActiveMainTab('videos')}
            className={`btn ${activeMainTab === 'videos' ? 'btn-gold' : 'btn-outline'} gallery-tab-btn`}
          >
            <Video size={17} />
            <span>पावन वीडियो ({DHAMMA_VIDEOS.length})</span>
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

        {/* =========================================================
            MODE 1 (DEFAULT): OPEN HARDCOVER PHOTO ALBUM BOOK SPREAD
           ========================================================= */}
        {activeMainTab === 'album' && (
          <div className="animate-fade-in">
            <div className="a4-book-stage album-book-stage">
              {currentSpread.type === 'cover' ? (
                <div className="a4-cover-stage-wrap">
                  <div
                    className="a4-hardcover-sheet album-cover-sheet"
                    onClick={() => setAlbumSpreadIdx(1)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') setAlbumSpreadIdx(1);
                    }}
                  >
                    <CornerLotusOrnament position="top-left" />
                    <CornerLotusOrnament position="top-right" />
                    <CornerLotusOrnament position="bottom-left" />
                    <CornerLotusOrnament position="bottom-right" />

                    <div className="a4-cover-spine-crease" aria-hidden="true"></div>

                    <div className="a4-cover-inner-frame">
                      <div className="a4-cover-trust-top">
                        <img src={logoHD} alt="RBJJT" className="a4-cover-logo" />
                        <span className="a4-cover-trust-name">{TRUST_INFO.nameHi}</span>
                        <span className="a4-cover-trust-reg">{TRUST_INFO.regNo} • सचित्र स्मृति संकलन</span>
                      </div>

                      <div className="a4-cover-title-block">
                        <h3 className="a4-cover-book-title">सचित्र ट्रस्ट स्मृति ग्रंथ</h3>
                        <span className="a4-cover-book-sub">सेवा प्रकल्प, सारनाथ व पंच महातीर्थ एल्बम</span>
                      </div>

                      <div className="album-cover-visual-pair">
                        <img src={GALLERY_ITEMS[0].image} alt="बाल शिक्षा" />
                        <img src={GALLERY_ITEMS[5].image} alt="सारनाथ सेवा" />
                      </div>

                      <div className="a4-cover-bottom-block">
                        <span className="a4-cover-motto">“ चरथ भिक्खवे चारिकं बहुजनहिताय बहुजनसुखाय ”</span>
                        <span className="a4-open-book-cta">
                          <BookOpen size={17} />
                          <span>सचित्र एल्बम खोलें ({GALLERY_ITEMS.length} चित्र)</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div key={currentSpread.id} className="a4-open-spread-shell">
                  <button
                    type="button"
                    onClick={() => setAlbumSpreadIdx((prev) => Math.max(0, prev - 1))}
                    disabled={albumSpreadIdx <= 0}
                    className="a4-side-turn-btn a4-turn-prev"
                    aria-label="पिछला एल्बम पन्ना"
                    title="पिछला एल्बम पन्ना"
                  >
                    <ChevronLeft size={22} />
                  </button>

                  <button
                    type="button"
                    onClick={() => setAlbumSpreadIdx((prev) => Math.min(albumSpreads.length - 1, prev + 1))}
                    disabled={albumSpreadIdx >= albumSpreads.length - 1}
                    className="a4-side-turn-btn a4-turn-next"
                    aria-label="अगला एल्बम पन्ना"
                    title="अगला एल्बम पन्ना"
                  >
                    <ChevronRight size={22} />
                  </button>

                  <div className="a4-book-binding">
                    <div className="a4-pages-spread album-pages-spread">
                      {renderAlbumSinglePage(currentSpread.leftItem, currentSpread.leftPageNum, 'a4-page-left')}
                      <div className="a4-book-spine" aria-hidden="true"></div>
                      {renderAlbumSinglePage(currentSpread.rightItem, currentSpread.rightPageNum, 'a4-page-right')}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Book Flip Controls + Cover Toggle */}
            <div className="a4-bottom-pager">
              <button
                type="button"
                onClick={() => setAlbumSpreadIdx((prev) => Math.max(0, prev - 1))}
                disabled={albumSpreadIdx <= 0}
                className="btn btn-outline btn-sm"
              >
                <ChevronLeft size={16} />
                <span>पिछला पन्ना</span>
              </button>

              <span className="a4-pager-status">
                {currentSpread.label} • ({albumSpreadIdx === 0 ? 'आवरण' : `${albumSpreadIdx} / ${albumSpreads.length - 1} अध्याय`})
              </span>

              <button
                type="button"
                onClick={() => setAlbumSpreadIdx((prev) => Math.min(albumSpreads.length - 1, prev + 1))}
                disabled={albumSpreadIdx >= albumSpreads.length - 1}
                className="btn btn-gold btn-sm"
              >
                <span>{albumSpreadIdx === 0 ? 'एल्बम खोलें' : 'अगला पन्ना'}</span>
                <ChevronRight size={16} />
              </button>
            </div>

            {/* Quick Chapter & Cover Thumbnail Strip Underneath the Book */}
            <div className="album-chapter-strip" aria-label="अध्याय त्वरित चयन">
              <button
                type="button"
                onClick={() => setAlbumSpreadIdx(0)}
                className={`album-thumb-chip ${albumSpreadIdx === 0 ? 'is-active' : ''}`}
              >
                <img src={logoHD} alt="मुखपृष्ठ" className="album-thumb-mini" />
                <div className="album-thumb-meta">
                  <span className="album-thumb-num">मुख्य आवरण</span>
                  <span className="album-thumb-title">ग्रंथ आवरण पृष्ठ</span>
                </div>
              </button>

              {albumSpreads.slice(1).map((spread, idx) => {
                const spreadRealIndex = idx + 1;
                return (
                  <button
                    key={spread.id}
                    type="button"
                    onClick={() => setAlbumSpreadIdx(spreadRealIndex)}
                    className={`album-thumb-chip ${albumSpreadIdx === spreadRealIndex ? 'is-active' : ''}`}
                  >
                    <img
                      src={spread.leftItem.image}
                      alt={spread.leftItem.title}
                      className="album-thumb-mini"
                    />
                    <div className="album-thumb-meta">
                      <span className="album-thumb-num">अध्याय ०{spreadRealIndex}</span>
                      <span className="album-thumb-title">{spread.leftItem.title}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* =========================================================
            MODE 2: FULL CATEGORY-FILTERED PHOTO GRID WITH LIGHTBOX
           ========================================================= */}
        {activeMainTab === 'grid' && (
          <div className="animate-fade-in">
            <div className="gallery-filters" role="group" aria-label="गैलरी श्रेणी फ़िल्टर">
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

            <div className="gallery-photo-grid">
              {filteredPhotos.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openPhotoInLightbox(item, filteredPhotos)}
                  className="gallery-photo-card"
                >
                  <div className="gallery-photo-media">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      onError={(e) => {
                        if (item.fallbackImage && e.target.src !== item.fallbackImage) {
                          e.target.onerror = null;
                          e.target.src = item.fallbackImage;
                        }
                      }}
                    />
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

        {/* =========================================================
            MODE 3: OFFICIAL DOCUMENTARY & MEDITATION VIDEOS
           ========================================================= */}
        {activeMainTab === 'videos' && (
          <div className="animate-fade-in">
            <div className="gallery-videos-grid">
              {DHAMMA_VIDEOS.map((vid) => (
                <article key={vid.id} className="video-showcase-card gallery-video-card">
                  <div className="gallery-video-player-wrap">
                    <video
                      src={vid.videoUrl}
                      controls
                      poster={vid.poster}
                      preload="metadata"
                    >
                      आपका ब्राउज़र वीडियो को सपोर्ट नहीं करता।
                    </video>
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
          </div>
        )}

        {/* =========================================================
            MODE 4: UPOSATH CALENDAR, SUTTA DISCOURSES & LITERATURE
           ========================================================= */}
        {activeMainTab === 'knowledge' && (
          <div className="animate-fade-in">
            <div className="gallery-uposath-card" style={{ marginBottom: '2rem' }}>
              <div className="gallery-subhead-kicker">
                <Calendar size={20} />
                <span>मासिक उपोसथ दिवस एवं अष्टांग शील साधना</span>
              </div>
              <h3 className="gallery-subhead-title">
                उपोसथ साधना कैलेंडर (RBJJT Sarnath)
              </h3>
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

      {/* High-Res Photo Lightbox Modal */}
      {activeLightboxItem && (
        <div
          className="gallery-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="gallery-lightbox-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="gallery-lightbox-close"
              onClick={() => setLightboxIndex(null)}
              aria-label="बंद करें"
            >
              <X size={20} />
            </button>

            <div className="gallery-lightbox-media">
              {lightboxSourceList.length > 1 && (
                <button
                  type="button"
                  className="gallery-lightbox-nav gallery-lightbox-prev"
                  onClick={() =>
                    setLightboxIndex((prev) => (prev - 1 + lightboxSourceList.length) % lightboxSourceList.length)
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
                  if (activeLightboxItem.fallbackImage && e.target.src !== activeLightboxItem.fallbackImage) {
                    e.target.onerror = null;
                    e.target.src = activeLightboxItem.fallbackImage;
                  }
                }}
              />

              {lightboxSourceList.length > 1 && (
                <button
                  type="button"
                  className="gallery-lightbox-nav gallery-lightbox-next"
                  onClick={() =>
                    setLightboxIndex((prev) => (prev + 1) % lightboxSourceList.length)
                  }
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
                  {lightboxIndex + 1} / {lightboxSourceList.length}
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
