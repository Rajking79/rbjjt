import React, { useState, useEffect } from 'react';
import {
  Sparkles, GraduationCap, HeartHandshake, HeartPulse,
  ShieldCheck, Check, ChevronLeft, ChevronRight, Pause, Play
} from 'lucide-react';
import { PILLARS, ROADMAP_TARGETS } from '../data/trustData';
import { CornerLotusOrnament } from './CornerLotusOrnament';
import { BodhiBranchCanopy } from './BodhiBranchCanopy';

import pillarShikshaImg from '../assets/pillars/pillar-shiksha.png';
import pillarDikshaImg from '../assets/pillars/pillar-diksha.png';
import pillarSwasthyaImg from '../assets/pillars/pillar-swasthya.png';
import pillarSanskarImg from '../assets/pillars/pillar-sanskar.png';
import pillarSurakshaImg from '../assets/pillars/pillar-suraksha.png';

const PILLAR_ARTWORKS = {
  education: pillarShikshaImg,
  initiation: pillarDikshaImg,
  health: pillarSwasthyaImg,
  sacraments: pillarSanskarImg,
  security: pillarSurakshaImg,
};

// Comfortable auto-scroll rhythm so visitors can read all 5 pillars effortlessly
const PILLAR_INTERVAL_MS = 6500;

export function AboutSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || PILLARS.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PILLARS.length);
    }, PILLAR_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isPaused, activeIndex]);

  const activePillar = PILLARS[activeIndex] || PILLARS[0];

  const getPillarIcon = (iconName) => {
    switch (iconName) {
      case 'GraduationCap': return <GraduationCap size={20} />;
      case 'Sparkles': return <Sparkles size={20} />;
      case 'HeartPulse': return <HeartPulse size={20} />;
      case 'HeartHandshake': return <HeartHandshake size={20} />;
      case 'ShieldCheck': return <ShieldCheck size={20} />;
      default: return <Sparkles size={20} />;
    }
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + PILLARS.length) % PILLARS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % PILLARS.length);
  };

  return (
    <div id="pillars" className="pillars-sanctuary-wrapper" style={{ position: 'relative' }}>
      <div id="about" style={{ position: 'absolute', top: 0 }}></div>
      <div id="roadmap" style={{ position: 'absolute', top: 0 }}></div>

      {/* =========================================================
          BAND 1: AUTO-SCROLLING 5 PILLARS SHOWCASE + 4 CORNER LOTUSES
         ========================================================= */}
      <section className="hero-section hero-section-serene pillars-hero-band">
        <div className="hero-stage-outer pillars-stage-outer">
          <CornerLotusOrnament position="top-left" />
          <CornerLotusOrnament position="top-right" />
          <CornerLotusOrnament position="bottom-left" />
          <CornerLotusOrnament position="bottom-right" />

          {/* Extreme Left & Right Side Arrows */}
          <button
            type="button"
            onClick={handlePrev}
            className="hero-side-arrow hero-side-arrow-left"
            aria-label="पिछला स्तंभ"
            title="पिछला स्तंभ"
          >
            <ChevronLeft size={22} />
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="hero-side-arrow hero-side-arrow-right"
            aria-label="अगला स्तंभ"
            title="अगला स्तंभ"
          >
            <ChevronRight size={22} />
          </button>

          <div className="container">
            {/* Clean Centered Page Header */}
            <div className="pillars-sanctuary-header">
              <span className="pillars-sanctuary-kicker">पंचशील आधारित सेवा संकल्प • राष्ट्रीय बौद्ध जन जागरण ट्रस्ट</span>
              <h1 className="pillars-sanctuary-title">हमारे 5 मुख्य आधार स्तंभ</h1>
            </div>

            {/* Clean 5-Pillar Selector Pills */}
            <div className="pillars-selector-strip" role="tablist" aria-label="5 मुख्य स्तंभ">
              {PILLARS.map((pillar, idx) => (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={activeIndex === idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`pillar-tab-chip ${activeIndex === idx ? 'active' : ''}`}
                >
                  {getPillarIcon(pillar.icon)}
                  <span>{pillar.titleHi}</span>
                </button>
              ))}
            </div>

            {/* Featured Active Pillar (Hero-Matched Synchronized Editorial Layout, Clean & Button-Free) */}
            <div key={activePillar.id} className="hero-grid hero-wisdom-grid hero-wisdom-animate pillars-stage-grid">
              {/* Left Column: Centered Fixed-Width Typography */}
              <div className="hero-content hero-content-centered">
                <div className="hero-step-kicker">
                  <span>{activePillar.pillarNo} • {activePillar.titleEn}</span>
                </div>

                <h2 className="hero-title hero-wisdom-title">
                  {activePillar.titleHi} — {activePillar.tagline}
                </h2>

                <p className="hero-desc hero-wisdom-thought">
                  {activePillar.description}
                </p>

                <span className="hero-center-rule" aria-hidden="true"></span>

                <div className="pillar-stage-highlights">
                  {activePillar.keyPills.map((kp, i) => (
                    <span key={i} className="pillar-stage-point">
                      <Check size={15} color="var(--color-success)" />
                      <span>{kp}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Column: Pure Transparent Pillar Illustration */}
              <div className="hero-visual-seamless">
                <img
                  src={PILLAR_ARTWORKS[activePillar.id] || pillarShikshaImg}
                  alt={activePillar.titleHi}
                  className="hero-illustration-pure"
                />
                <div className="hero-image-caption-block">
                  <span className="hero-place-name">{activePillar.pillarNo} : {activePillar.titleHi}</span>
                  <span className="hero-burmese-caption">{activePillar.titleEn}</span>
                </div>
              </div>
            </div>

            {/* Calm Auto-Scroll Indicator + Pause/Play & Mobile Prev/Next Strip */}
            <div className="hero-slide-footer-controls">
              <button
                type="button"
                onClick={handlePrev}
                className="hero-mobile-nav-btn"
                aria-label="पिछला स्तंभ"
              >
                <ChevronLeft size={16} />
                <span>पिछला</span>
              </button>

              <div className="pillars-progress-dots" aria-label="स्तंभ क्रम">
                {PILLARS.map((pillar, idx) => (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`pillar-dot ${activeIndex === idx ? 'is-active' : ''}`}
                    aria-label={pillar.titleHi}
                    title={pillar.titleHi}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                className="hero-pause-pill"
                aria-label={isPaused ? 'स्वतः बदलना चालू करें' : 'स्लाइड रोकें'}
              >
                {isPaused ? <Play size={14} /> : <Pause size={14} />}
                <span>{isPaused ? 'जारी रखें' : 'रोकें'}</span>
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="hero-mobile-nav-btn"
                aria-label="अगला स्तंभ"
              >
                <span>अगला</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Wide 5-Column Summary Strip (Same Style as Home Objectives Band, Syncs with Auto-Scroll) */}
        <div className="pillars-wide-strip-wrap">
          <div className="pillars-five-summary-grid">
            {PILLARS.map((pillar, idx) => (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`hero-event-card hero-objective-cell pillar-summary-cell ${activeIndex === idx ? 'is-selected' : ''}`}
              >
                <span className="hero-objective-num">{pillar.pillarNo}</span>
                <h3 className="hero-objective-title">{pillar.titleHi}</h3>
                <span className="hero-objective-focus">{pillar.titleEn}</span>
                <p className="hero-objective-detail">{pillar.shortDesc}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          BAND 2: 5-TIER ROADMAP WITH BODHI CANOPY (BUTTON-FREE & INFORMATIVE)
         ========================================================= */}
      <section className="founder-sanctuary-band pillars-roadmap-band">
        <BodhiBranchCanopy />
        <CornerLotusOrnament position="bottom-left" />
        <CornerLotusOrnament position="bottom-right" />

        <div className="founder-wide-container">
          <div className="pillars-roadmap-head">
            <span className="pillars-sanctuary-kicker">स्थानीय से केंद्रीय स्तर • सेवा व संगठन रूपरेखा</span>
            <h2 className="pillars-roadmap-title">5-स्तरीय सेवा एवं संगठन कार्य योजना</h2>
            <p className="pillars-roadmap-subtitle">
              प्रत्येक स्तंभ का ग्राम, ब्लॉक, जनपद और केंद्रीय स्तर तक सुव्यवस्थित संचालन व सामाजिक समन्वय
            </p>
          </div>

          <div className="roadmap-sanctuary-grid">
            {ROADMAP_TARGETS.map((target, idx) => (
              <article key={target.id || idx} className="roadmap-sanctuary-card">
                <div className="roadmap-sanctuary-top">
                  <span className="roadmap-sanctuary-leaf" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                      <path d="M3 16 C4 8, 10 3, 17 3 C16 10, 11 16, 3 16 Z" fill="#A8BA82" stroke="#4A2E1B" strokeWidth="1.25" />
                      <path d="M3 16 Q10 10 16 4" stroke="#4A2E1B" strokeWidth="0.9" />
                    </svg>
                  </span>
                  <span className="roadmap-sanctuary-level">{target.level}</span>
                </div>

                <h3 className="roadmap-sanctuary-name">{target.title}</h3>
                <span className="roadmap-sanctuary-scope">{target.scope}</span>
                <p className="roadmap-sanctuary-desc">{target.shortDesc}</p>

                <ul className="roadmap-sanctuary-points">
                  {target.points.map((pt, pIdx) => (
                    <li key={pIdx}>
                      <Check size={14} color="var(--color-success)" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div className="roadmap-sanctuary-mgmt">
                  <strong>संचालन:</strong> {target.management}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
