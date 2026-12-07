import React, { useState } from 'react';
import { Calendar, MapPin, Clock } from 'lucide-react';
import { TRUST_ACTIVITIES, UPCOMING_EVENTS } from '../data/trustData';
import { CornerLotusOrnament } from './CornerLotusOrnament';
import sarnathStupaImg from '../assets/sarnath-dhamekh-stupa.jpg';

const BodhiLeafMark = () => (
  <svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M3 16 C4 8, 10 3, 17 3 C16 10, 11 16, 3 16 Z" fill="#A8BA82" stroke="#4A2E1B" strokeWidth="1.25" />
    <path d="M3 16 Q10 10 16 4" stroke="#4A2E1B" strokeWidth="0.9" />
  </svg>
);

export function EventsCalendarSection() {
  const [viewFilter, setViewFilter] = useState('all'); // 'all' | 'activities' | 'events'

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
              विभिन्न स्थानों पर संचालित सेवा कार्य एवं कार्यक्रम • सारनाथ व प्रांतीय इकाइयाँ
            </span>
            <h2 className="pillars-sanctuary-title">
              ट्रस्ट की गतिविधियाँ एवं आगामी कार्यक्रम
            </h2>
            <p className="pillars-roadmap-subtitle">
              शिक्षा, दीक्षा, दहेज-मुक्त संस्कार, ध्यान-स्वास्थ्य शिविर तथा देश के विभिन्न स्थानों पर होने वाले प्रमुख धम्म कार्यक्रम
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
              आगामी कार्यक्रम ({UPCOMING_EVENTS.length})
            </button>
          </div>

          {/* Clean 3-Column Matted Photo Cards for Activities (No Form/Registration Buttons) */}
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

                    <span className="hero-center-rule sanctuary-card-rule" aria-hidden="true"></span>

                    <p className="sanctuary-activity-desc">{act.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Redesigned Regional & Annual Mahotsav Sanctuary Cards (No RSVP/Registration) */}
          {(viewFilter === 'all' || viewFilter === 'events') && (
            <div id="events" className="sanctuary-almanac-section">
              <div className="pillars-sanctuary-header sanctuary-sub-header">
                <span className="pillars-sanctuary-kicker">
                  जगह-जगह आयोजित होने वाले धम्म कार्यक्रम व महामहोत्सव
                </span>
                <h3 className="sanctuary-sub-title">
                  आगामी धम्म कार्यक्रम एवं वार्षिक पंचांग
                </h3>
              </div>

              <div className="sanctuary-events-grid">
                {UPCOMING_EVENTS.map((event) => (
                  <article key={event.id} className="sanctuary-event-card">
                    <div className="sanctuary-event-top">
                      <span className="sanctuary-event-badge">
                        <BodhiLeafMark />
                        <span>{event.badge}</span>
                      </span>
                      <span className="sanctuary-event-type">{event.type}</span>
                    </div>

                    <h4 className="sanctuary-event-title">{event.title}</h4>

                    <div className="sanctuary-event-details">
                      <div className="sanctuary-event-detail-line">
                        <Calendar size={14} />
                        <strong>{event.date}</strong>
                      </div>
                      <div className="sanctuary-event-detail-line">
                        <MapPin size={14} />
                        <span>{event.location}</span>
                      </div>
                    </div>

                    <span className="hero-center-rule sanctuary-card-rule" aria-hidden="true"></span>

                    <p className="sanctuary-event-desc">{event.desc}</p>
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
