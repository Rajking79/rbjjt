import React, { useState, useEffect } from 'react';
import {
  Calendar,
  MapPin,
  Sparkles,
  Clock,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play
} from 'lucide-react';
import { TRUST_ACTIVITIES, UPCOMING_EVENTS } from '../data/trustData';
import { CornerLotusOrnament } from './CornerLotusOrnament';

const ACTIVITY_INTERVAL_MS = 7500;

export function EventsCalendarSection({ onNavigate }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || TRUST_ACTIVITIES.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % TRUST_ACTIVITIES.length);
    }, ACTIVITY_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isPaused]);

  const activeActivity = TRUST_ACTIVITIES[activeIdx] || TRUST_ACTIVITIES[0];

  const handleHashNav = (e, href) => {
    if (href.startsWith('#') && onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + TRUST_ACTIVITIES.length) % TRUST_ACTIVITIES.length);
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % TRUST_ACTIVITIES.length);
  };

  return (
    <div className="dhamma-programs-wrapper">
      {/* =========================================================
          BAND 2A: SYNCHRONIZED 6-ACTIVITY ILLUSTRATED STAGE (MATCHING PILLARS/HERO)
         ========================================================= */}
      <section id="activities" className="hero-section hero-section-serene activities-stage-section">
        <div className="hero-stage-outer pillars-stage-outer">
          <CornerLotusOrnament position="top-left" />
          <CornerLotusOrnament position="top-right" />
          <CornerLotusOrnament position="bottom-left" />
          <CornerLotusOrnament position="bottom-right" />

          {/* Extreme Side Arrows */}
          <button
            type="button"
            onClick={handlePrev}
            className="hero-side-arrow hero-side-arrow-left"
            aria-label="पिछली गतिविधि"
            title="पिछली गतिविधि"
          >
            <ChevronLeft size={22} />
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="hero-side-arrow hero-side-arrow-right"
            aria-label="अगली गतिविधि"
            title="अगली गतिविधि"
          >
            <ChevronRight size={22} />
          </button>

          <div className="container">
            <div className="pillars-sanctuary-header">
              <span className="pillars-sanctuary-kicker">
                निरंतर संचालित सामाजिक व धम्म प्रकल्प • वर्षभर सक्रिय सेवा
              </span>
              <h2 className="pillars-sanctuary-title">
                ट्रस्ट की ६ प्रमुख नियमित गतिविधियाँ
              </h2>
            </div>

            {/* Category Selector Chips */}
            <div className="pillars-selector-strip" role="tablist" aria-label="ट्रस्ट की गतिविधियाँ">
              {TRUST_ACTIVITIES.map((act, idx) => (
                <button
                  key={act.id}
                  type="button"
                  role="tab"
                  aria-selected={activeIdx === idx}
                  onClick={() => setActiveIdx(idx)}
                  className={`pillar-tab-chip ${activeIdx === idx ? 'active' : ''}`}
                >
                  <span>{act.category}</span>
                </button>
              ))}
            </div>

            {/* Split Illustrated Stage (Text Left + Framed Bespoke Watercolor Illustration Right) */}
            <div key={activeActivity.id} className="hero-grid hero-wisdom-grid hero-wisdom-animate pillars-stage-grid">
              <div className="hero-content hero-content-centered">
                <div className="hero-step-kicker">
                  <span>{activeActivity.stepNo} • {activeActivity.category}</span>
                </div>

                <h3 className="hero-title hero-wisdom-title">
                  {activeActivity.title}
                </h3>

                <p className="hero-desc hero-wisdom-thought">
                  {activeActivity.desc}
                </p>

                <span className="hero-center-rule" aria-hidden="true"></span>

                <div className="activity-stage-meta-pills">
                  <span className="activity-stage-pill">
                    <Clock size={14} />
                    <span>{activeActivity.schedule}</span>
                  </span>
                  <span className="activity-stage-pill">
                    <MapPin size={14} />
                    <span>{activeActivity.location}</span>
                  </span>
                </div>

                <a
                  href={activeActivity.ctaHref}
                  onClick={(e) => handleHashNav(e, activeActivity.ctaHref)}
                  className="btn btn-gold btn-sm activity-stage-cta"
                >
                  <span>{activeActivity.ctaLabel}</span>
                  <ArrowRight size={15} />
                </a>
              </div>

              <div className="hero-visual-seamless">
                <div className="dhamma-stage-art-frame">
                  <img
                    src={activeActivity.image}
                    alt={activeActivity.title}
                    className="dhamma-stage-art-img"
                  />
                </div>
                <div className="hero-image-caption-block">
                  <span className="hero-place-name">{activeActivity.stepNo} : {activeActivity.category}</span>
                  <span className="hero-burmese-caption">{activeActivity.tagline}</span>
                </div>
              </div>
            </div>

            {/* Calm Stage Footer Controls */}
            <div className="hero-slide-footer-controls">
              <button
                type="button"
                onClick={handlePrev}
                className="hero-mobile-nav-btn"
                aria-label="पिछली गतिविधि"
              >
                <ChevronLeft size={16} />
                <span>पिछला</span>
              </button>

              <div className="pillars-progress-dots" aria-label="गतिविधि क्रम">
                {TRUST_ACTIVITIES.map((act, idx) => (
                  <button
                    key={act.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`pillar-dot ${activeIdx === idx ? 'is-active' : ''}`}
                    aria-label={act.title}
                    title={act.title}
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
                aria-label="अगली गतिविधि"
              >
                <span>अगला</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Wide 6-Cell Synced Selector Strip (Matching Home 4-Cell Band & Pillars 5-Cell Band) */}
        <div className="pillars-wide-strip-wrap">
          <div className="activities-six-summary-grid">
            {TRUST_ACTIVITIES.map((act, idx) => (
              <button
                key={act.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`hero-event-card hero-objective-cell pillar-summary-cell ${activeIdx === idx ? 'is-selected' : ''}`}
              >
                <span className="hero-objective-num">{act.stepNo}</span>
                <h4 className="hero-objective-title">{act.category}</h4>
                <span className="hero-objective-focus">{act.schedule}</span>
                <p className="hero-objective-detail">{act.title}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          BAND 2B: ANNUAL MAHOTSAVS & PROGRAMME ALMANAC
         ========================================================= */}
      <section id="events" className="section events-almanac-band">
        <div className="container">
          <div className="pillars-roadmap-head">
            <span className="pillars-sanctuary-kicker">
              पावन बौद्ध पर्व, वार्षिक महामहोत्सव व साधना शिविर
            </span>
            <h2 className="pillars-roadmap-title">
              वार्षिक धम्म कार्यक्रम पंचांग
            </h2>
            <p className="pillars-roadmap-subtitle">
              सारनाथ एवं विभिन्न प्रांतों में आयोजित होने वाले आगामी बौद्ध महासम्मेलनों, दीक्षा समारोहों व ध्यान शिविरों का वार्षिक विवरण
            </p>
          </div>

          <div className="events-almanac-ledger">
            {UPCOMING_EVENTS.map((event) => (
              <article key={event.id} className="events-ledger-row">
                <div className="events-ledger-date">
                  <span className="event-badge-tag">{event.badge}</span>
                  <span className="event-type-pill">{event.type}</span>
                </div>

                <div className="events-ledger-body">
                  <div className="event-meta-row">
                    <span className="event-meta-item">
                      <Calendar size={14} color="var(--color-gold)" />
                      <strong>{event.date}</strong>
                    </span>
                    <span className="event-meta-item">
                      <MapPin size={14} color="var(--color-primary)" />
                      <span>{event.location}</span>
                    </span>
                  </div>
                  <h3 className="event-title">{event.title}</h3>
                  <p className="event-desc">{event.desc}</p>
                </div>

                <div className="events-ledger-action">
                  <a
                    href="#forms"
                    onClick={(e) => handleHashNav(e, '#forms')}
                    className="btn btn-outline btn-sm"
                  >
                    <Sparkles size={14} />
                    <span>पंजीकरण (RSVP)</span>
                  </a>
                  <span className="event-free-tag">
                    <CheckCircle2 size={13} color="var(--color-success)" />
                    <span>निःशुल्क प्रवेश</span>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
