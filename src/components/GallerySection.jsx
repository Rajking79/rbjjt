import React, { useState, useMemo } from 'react';
import { Video, Images } from 'lucide-react';
import { GALLERY_ITEMS, DHAMMA_VIDEOS } from '../data/trustData';
import { CornerLotusOrnament } from './CornerLotusOrnament';
import { BodhiBranchCanopy } from './BodhiBranchCanopy';
import sarnathStupaImg from '../assets/sarnath-dhamekh-stupa.jpg';

const BodhiLeafMark = () => (
  <svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M3 16 C4 8, 10 3, 17 3 C16 10, 11 16, 3 16 Z" fill="#A8BA82" stroke="#4A2E1B" strokeWidth="1.25" />
    <path d="M3 16 Q10 10 16 4" stroke="#4A2E1B" strokeWidth="0.9" />
  </svg>
);

export function GallerySection() {
  const [activeMainTab, setActiveMainTab] = useState('photos'); // 'photos' | 'videos'
  const [selectedCategory, setSelectedCategory] = useState('सभी');

  const categories = useMemo(() => {
    const uniq = Array.from(new Set(GALLERY_ITEMS.map((item) => item.category).filter(Boolean)));
    return ['सभी', ...uniq];
  }, []);

  const filteredPhotos = useMemo(() => {
    if (selectedCategory === 'सभी') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="gallery" className="founder-sanctuary-band sanctuary-gallery-band">
      <BodhiBranchCanopy />
      <CornerLotusOrnament position="bottom-left" />
      <CornerLotusOrnament position="bottom-right" />

      <div className="founder-wide-container">
        {/* Clean Centered Sanctuary Header */}
        <div className="pillars-sanctuary-header">
          <span className="pillars-sanctuary-kicker">
            सारनाथ व प्रांतीय कार्यक्रमों की पावन झलकियाँ • राष्ट्रीय बौद्ध जन जागरण ट्रस्ट
          </span>
          <h2 className="pillars-sanctuary-title">
            ट्रस्ट की फोटो एवं वीडियो गैलरी
          </h2>
          <p className="pillars-roadmap-subtitle">
            बौद्ध महातीर्थों एवं ट्रस्ट द्वारा आयोजित सामाजिक व सांस्कृतिक कार्यक्रमों के चुनिंदा दृश्य तथा वीडियो प्रस्तुतियाँ
          </p>
        </div>

        {/* Clean 2-Tab Selector: Photos & Videos Only */}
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
        </div>

        {/* TAB 1: Peaceful Static Matted Photo Exhibition Wall (No Lightbox Popup) */}
        {activeMainTab === 'photos' && (
          <div className="animate-fade-in">
            <div className="pillars-selector-strip sanctuary-subfilters" role="group" aria-label="गैलरी श्रेणी फ़िल्टर">
              {categories.map((cat) => {
                const count =
                  cat === 'सभी'
                    ? GALLERY_ITEMS.length
                    : GALLERY_ITEMS.filter((item) => item.category === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`pillar-tab-chip sanctuary-sub-chip ${selectedCategory === cat ? 'active' : ''}`}
                  >
                    {cat} ({count})
                  </button>
                );
              })}
            </div>

            <div className="sanctuary-gallery-grid">
              {filteredPhotos.map((item) => (
                <article key={item.id} className="sanctuary-photo-card sanctuary-photo-static">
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
                  </div>

                  <div className="sanctuary-photo-body">
                    <div className="sanctuary-card-kicker-row">
                      <BodhiLeafMark />
                      <span className="sanctuary-card-kicker">{item.category}</span>
                    </div>
                    <h3 className="sanctuary-photo-title">{item.title}</h3>
                    <span className="hero-center-rule sanctuary-card-rule" aria-hidden="true"></span>
                    <p className="sanctuary-photo-desc">{item.desc}</p>
                  </div>
                </article>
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
                  <span className="hero-center-rule sanctuary-card-rule" aria-hidden="true"></span>
                  <p className="sanctuary-video-desc">{vid.desc}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
