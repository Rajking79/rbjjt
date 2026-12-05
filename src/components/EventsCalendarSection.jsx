import React, { useState } from 'react';
import {
  Calendar,
  MapPin,
  Sparkles,
  Clock,
  ArrowRight,
  CheckCircle2,
  Upload
} from 'lucide-react';
import { useLivePortalData } from '../utils/livePortalStore';
import sarnathStupaImg from '../assets/sarnath-dhamekh-stupa.jpg';

export function EventsCalendarSection({ onNavigate, onOpenAdminPanel }) {
  const { activities, events } = useLivePortalData();
  const [viewFilter, setViewFilter] = useState('all'); // 'all' | 'activities' | 'events'

  const handleHashNav = (e, href) => {
    if (href && href.startsWith('#') && onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <div id="activities" className="dhamma-programs-wrapper">
      {/* Regular Activities & Real-Time Uploads Grid */}
      <section className="section fixed-activities-section">
        <div className="container">
          <div className="fixed-section-bar">
            <div>
              <h2 className="fixed-section-heading">ट्रस्ट की गतिविधियाँ एवं आगामी कार्यक्रम</h2>
              <p className="fixed-section-sub">
                सारनाथ व विभिन्न जनपदों में संचालित सेवा प्रकल्प, कार्यक्रम और वार्षिक धम्म महामहोत्सव
              </p>
            </div>

            <div className="fixed-bar-right">
              <div className="fixed-filter-pills">
                <button
                  type="button"
                  onClick={() => setViewFilter('all')}
                  className={`filter-btn ${viewFilter === 'all' ? 'active' : ''}`}
                >
                  सभी ({activities.length + events.length})
                </button>
                <button
                  type="button"
                  onClick={() => setViewFilter('activities')}
                  className={`filter-btn ${viewFilter === 'activities' ? 'active' : ''}`}
                >
                  गतिविधियाँ ({activities.length})
                </button>
                <button
                  type="button"
                  onClick={() => setViewFilter('events')}
                  className={`filter-btn ${viewFilter === 'events' ? 'active' : ''}`}
                >
                  आगामी कार्यक्रम ({events.length})
                </button>
              </div>

              <button
                type="button"
                onClick={() => onOpenAdminPanel && onOpenAdminPanel('activities')}
                className="btn btn-outline btn-sm"
              >
                <Upload size={14} />
                <span>गतिविधि अपलोड करें</span>
              </button>
            </div>
          </div>

          {/* Activities Fixed Uniform Grid */}
          {(viewFilter === 'all' || viewFilter === 'activities') && (
            <div className="fixed-activities-grid">
              {activities.map((act) => (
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
                    {act.isCustom && <span className="fixed-live-corner">लाइव नया</span>}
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

          {/* Upcoming Events & Annual Mahotsav Fixed List */}
          {(viewFilter === 'all' || viewFilter === 'events') && (
            <div id="events" className="fixed-events-block">
              <h3 className="fixed-subsection-title">
                <Calendar size={18} />
                <span>आगामी धम्म कार्यक्रम एवं वार्षिक महामहोत्सव</span>
              </h3>

              <div className="events-almanac-ledger">
                {events.map((event) => (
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
