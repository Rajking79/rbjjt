import React, { useState } from 'react';
import {
  Calendar,
  MapPin,
  Sparkles,
  Clock,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { TRUST_ACTIVITIES, UPCOMING_EVENTS } from '../data/trustData';
import { CornerLotusOrnament } from './CornerLotusOrnament';
import sarnathStupaImg from '../assets/sarnath-dhamekh-stupa.jpg';

const BodhiLeafMark = () => (
  <svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M3 16 C4 8, 10 3, 17 3 C16 10, 11 16, 3 16 Z" fill="#A8BA82" stroke="#4A2E1B" strokeWidth="1.25" />
    <path d="M3 16 Q10 10 16 4" stroke="#4A2E1B" strokeWidth="0.9" />
  </svg>
);

export function EventsCalendarSection({ onNavigate }) {
  const [viewFilter, setViewFilter] = useState('all'); // 'all' | 'activities' | 'events'

  const handleHashNav = (e, href) => {
    if (href && href.startsWith('#') && onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <section id="activities" className="hero-section hero-section-serene sanctuary-activities-band">
      <div className="sanctuary-stage-frame">
        <CornerLotusOrnament position="top-left" />
        <CornerLotusOrnament position="top-right" />
        <CornerLotusOrnament position="bottom-left" />
        <CornerLotusOrnament position="bottom-right" />

        <div className="founder-wide-container">
          <div className="pillars-sanctuary-header">
            <span className="pillars-sanctuary-kicker">
              निरंतर संचालित सेवा प्रकल्प एवं वार्षिक उत्सव • सारनाथ व प्रांतीय इकाइयाँ
            </span>
            <h2 className="pillars-sanctuary-title">
              ट्रस्ट की गतिविधियाँ एवं आगामी कार्यक्रम
            </h2>
            <p className="pillars-roadmap-subtitle">
              शिक्षा, दीक्षा, दहेज-मुक्त संस्कार, ध्यान-स्वास्थ्य शिविर एवं वर्षभर आयोजित होने वाले मुख्य धम्म महामहोत्सव
            </p>
          </div>

          <div className="pillars-selector-strip" role="tablist" aria-label="गतिविधि व कार्यक्रम फ़िल्टर">
            <button
              type="button"
              role="tab"
              aria-selected={viewFilter === 'all'}
              onClick={() => setViewFilter('all')}
              className={`pillar-tab-chip ${viewFilter === 'all' ? 'active' : ''}`}
            >
              सभी ({TRUST_ACTIVITIES.length + UPCOMING_EVENTS.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewFilter === 'activities'}
              onClick={() => setViewFilter('activities')}
              className={`pillar-tab-chip ${viewFilter === 'activities' ? 'active' : ''}`}
            >
              नियमित गतिविधियाँ ({TRUST_ACTIVITIES.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewFilter === 'events'}
              onClick={() => setViewFilter('events')}
              className={`pillar-tab-chip ${viewFilter === 'events' ? 'active' : ''}`}
            >
              वार्षिक महामहोत्सव ({UPCOMING_EVENTS.length})
            </button>
          </div>

          {/* 3-Column Sanctuary Matted Photo Cards */}
          {(viewFilter === 'all' || viewFilter === 'activities') && (
            <div className="sanctuary-activities-grid">
              {TRUST_ACTIVITIES.map((act) => (
                <article key={act.id} className="sanctuary-activity-card">
                  <div className="sanctuary-card-photo-mat">
                    <img
                      src={act.image || sarnathStupaImg}
                      alt={act.title}
                      loading="lazy"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = sarnathStupaImg;
                      }}
                    />
                  </div>

                  <div className="sanctuary-activity-body">
                    <div className="sanctuary-card-kicker-row">
                      <BodhiLeafMark />
                      <span className="sanctuary-card-kicker">{act.category}</span>
                    </div>

                    <h3 className="sanctuary-activity-title">{act.title}</h3>

                    <div className="sanctuary-activity-meta">
                      <span>
                        <Clock size={13} />
                        {act.schedule}
                      </span>
                      <span>
                        <MapPin size={13} />
                        {act.location}
                      </span>
                    </div>

                    <p className="sanctuary-activity-desc">{act.desc}</p>

                    <div className="sanctuary-activity-foot">
                      <a
                        href={act.ctaHref || '#forms'}
                        onClick={(e) => handleHashNav(e, act.ctaHref || '#forms')}
                        className="sanctuary-text-link"
                      >
                        <span>{act.ctaLabel || 'सहभागिता / पंजीकरण'}</span>
                        <ArrowRight size={14} />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Upcoming Annual Mahotsavs Almanac */}
          {(viewFilter === 'all' || viewFilter === 'events') && (
            <div id="events" className="sanctuary-almanac-section">
              <div className="hero-four-events-head">
                <h3 className="hero-objectives-heading">आगामी धम्म कार्यक्रम एवं वार्षिक महामहोत्सव पंचांग</h3>
              </div>

              <div className="sanctuary-almanac-ledger">
                {UPCOMING_EVENTS.map((event) => (
                  <article key={event.id} className="sanctuary-almanac-row">
                    <div className="sanctuary-almanac-badge-col">
                      <span className="hero-objective-num">{event.badge}</span>
                      <span className="sanctuary-almanac-type">{event.type}</span>
                    </div>

                    <div className="sanctuary-almanac-info">
                      <div className="sanctuary-almanac-meta">
                        <span>
                          <Calendar size={13} />
                          <strong>{event.date}</strong>
                        </span>
                        <span>
                          <MapPin size={13} />
                          {event.location}
                        </span>
                      </div>
                      <h4>{event.title}</h4>
                      <p>{event.desc}</p>
                    </div>

                    <div className="sanctuary-almanac-cta">
                      <a
                        href="#forms"
                        onClick={(e) => handleHashNav(e, '#forms')}
                        className="btn btn-outline btn-sm"
                      >
                        <Sparkles size={14} />
                        <span>पंजीकरण (RSVP)</span>
                      </a>
                      <span className="sanctuary-free-label">
                        <CheckCircle2 size={13} color="var(--color-success)" />
                        <span>निःशुल्क प्रवेश</span>
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
