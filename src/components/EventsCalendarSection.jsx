import React, { useState } from 'react';
import {
  Calendar,
  MapPin,
  Sparkles,
  Clock,
  ArrowRight,
  CheckCircle2,
  Activity
} from 'lucide-react';
import { TRUST_ACTIVITIES, UPCOMING_EVENTS } from '../data/trustData';
import sarnathStupaImg from '../assets/sarnath-dhamekh-stupa.jpg';

export function EventsCalendarSection({ onNavigate }) {
  const [viewFilter, setViewFilter] = useState('all'); // 'all' | 'activities' | 'events'

  const handleHashNav = (e, href) => {
    if (href && href.startsWith('#') && onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <div id="activities" className="dhamma-programs-wrapper">
      <section className="section fixed-activities-section">
        <div className="container">
          <div className="section-header">
            <div className="badge-tag">
              <Activity size={14} />
              <span>निरंतर संचालित सेवा प्रकल्प एवं कार्यक्रम</span>
            </div>
            <h2 className="section-title">ट्रस्ट की गतिविधियाँ एवं आगामी कार्यक्रम</h2>
            <div className="title-ornament">
              <span className="dharma-wheel">☸</span>
            </div>
            <p className="section-subtitle">
              शिक्षा, दीक्षा, दहेज-मुक्त संस्कार, ध्यान-स्वास्थ्य शिविर और वार्षिक धम्म महामहोत्सव का व्यवस्थित विवरण
            </p>
          </div>

          <div className="fixed-filter-center">
            <button
              type="button"
              onClick={() => setViewFilter('all')}
              className={`filter-btn ${viewFilter === 'all' ? 'active' : ''}`}
            >
              सभी ({TRUST_ACTIVITIES.length + UPCOMING_EVENTS.length})
            </button>
            <button
              type="button"
              onClick={() => setViewFilter('activities')}
              className={`filter-btn ${viewFilter === 'activities' ? 'active' : ''}`}
            >
              नियमित गतिविधियाँ ({TRUST_ACTIVITIES.length})
            </button>
            <button
              type="button"
              onClick={() => setViewFilter('events')}
              className={`filter-btn ${viewFilter === 'events' ? 'active' : ''}`}
            >
              आगामी कार्यक्रम ({UPCOMING_EVENTS.length})
            </button>
          </div>

          {/* Uniform 3-Column Fixed Activities Grid */}
          {(viewFilter === 'all' || viewFilter === 'activities') && (
            <div className="fixed-activities-grid">
              {TRUST_ACTIVITIES.map((act) => (
                <article key={act.id} className="fixed-activity-card">
                  <div className="fixed-activity-media">
                    <img
                      src={act.image || sarnathStupaImg}
                      alt={act.title}
                      loading="lazy"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = sarnathStupaImg;
                      }}
                    />
                    <span className="fixed-activity-cat">{act.category}</span>
                  </div>

                  <div className="fixed-activity-body">
                    <div className="fixed-activity-meta">
                      <span>
                        <Clock size={13} />
                        {act.schedule}
                      </span>
                      <span>
                        <MapPin size={13} />
                        {act.location}
                      </span>
                    </div>

                    <h3 className="fixed-activity-title">{act.title}</h3>
                    <p className="fixed-activity-desc">{act.desc}</p>

                    <div className="fixed-activity-foot">
                      <a
                        href={act.ctaHref || '#forms'}
                        onClick={(e) => handleHashNav(e, act.ctaHref || '#forms')}
                        className="fixed-activity-link"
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

          {/* Upcoming Events & Annual Mahotsav Schedule */}
          {(viewFilter === 'all' || viewFilter === 'events') && (
            <div id="events" className="fixed-events-block">
              <h3 className="fixed-subsection-title">
                <Calendar size={18} />
                <span>आगामी धम्म कार्यक्रम एवं वार्षिक महामहोत्सव</span>
              </h3>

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
                      <h4 className="event-title">{event.title}</h4>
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
          )}
        </div>
      </section>
    </div>
  );
}
