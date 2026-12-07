import React from 'react';
import { Calendar, MapPin } from 'lucide-react';
import { UPCOMING_EVENTS } from '../data/trustData';
import { CornerLotusOrnament } from './CornerLotusOrnament';

const BodhiLeafMark = () => (
  <svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M3 16 C4 8, 10 3, 17 3 C16 10, 11 16, 3 16 Z" fill="#A8BA82" stroke="#4A2E1B" strokeWidth="1.25" />
    <path d="M3 16 Q10 10 16 4" stroke="#4A2E1B" strokeWidth="0.9" />
  </svg>
);

export function EventsCalendarSection() {
  return (
    <section id="events" className="hero-section hero-section-serene sanctuary-activities-band">
      <div id="activities" className="sanctuary-stage-frame">
        <CornerLotusOrnament position="top-left" />
        <CornerLotusOrnament position="top-right" />
        <CornerLotusOrnament position="bottom-left" />
        <CornerLotusOrnament position="bottom-right" />

        <div className="founder-wide-container">
          <div className="pillars-sanctuary-header">
            <span className="pillars-sanctuary-kicker">
              विभिन्न जनपदों एवं सारनाथ में आयोजित होने वाले कार्यक्रम
            </span>
            <h2 className="pillars-sanctuary-title">
              आगामी धम्म कार्यक्रम एवं वार्षिक पंचांग
            </h2>
            <p className="pillars-roadmap-subtitle">
              जगह-जगह आयोजित होने वाले आगामी बौद्ध महासम्मेलनों, दीक्षा समारोहों, सामूहिक विवाह एवं साधना शिविरों की विवरणिका
            </p>
          </div>

          <div className="sanctuary-events-grid">
            {UPCOMING_EVENTS.map((event) => (
              <article key={event.id} className="sanctuary-event-card">
                <div className="sanctuary-event-top">
                  <span className="sanctuary-event-badge">
                    <BodhiLeafMark />
                    <span>{event.badge}</span>
                  </span>
                  <span className="sanctuary-event-type">• {event.type}</span>
                </div>

                <h3 className="sanctuary-event-title">{event.title}</h3>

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
      </div>
    </section>
  );
}
