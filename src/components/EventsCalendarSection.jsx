import React from 'react';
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

export function EventsCalendarSection({ onNavigate }) {
  const handleHashNav = (e, href) => {
    if (href.startsWith('#') && onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <div className="dhamma-programs-wrapper">
      {/* Band 2A: Ongoing Regular Activities & Service Drives */}
      <section id="activities" className="section activities-section">
        <div className="container">
          <div className="section-header">
            <div className="badge-tag">
              <Activity size={14} />
              <span>निरंतर संचालित सामाजिक व धम्म प्रकल्प</span>
            </div>
            <h2 className="section-title">ट्रस्ट की नियमित गतिविधियाँ एवं सेवा कार्य</h2>
            <div className="title-ornament">
              <span className="dharma-wheel">☸</span>
            </div>
            <p className="section-subtitle">
              शिक्षा, दीक्षा, दहेज-मुक्त संस्कार, स्वास्थ्य-विपश्यना और नारी सम्मान — सारनाथ व प्रांतीय इकाइयों में वर्षभर चलने वाली सक्रिय सेवा गतिविधियाँ
            </p>
          </div>

          <div className="activities-grid">
            {TRUST_ACTIVITIES.map((act) => (
              <article key={act.id} className="activity-card">
                <div className="activity-thumb-wrap">
                  <img
                    src={act.image}
                    alt={act.title}
                    className="activity-thumb-img"
                    loading="lazy"
                  />
                  <span className="activity-category-pill">{act.category}</span>
                </div>

                <div className="activity-card-body">
                  <div className="activity-meta-strip">
                    <span className="activity-meta-tag">
                      <Clock size={13} />
                      <span>{act.schedule}</span>
                    </span>
                    <span className="activity-meta-tag">
                      <MapPin size={13} />
                      <span>{act.location}</span>
                    </span>
                  </div>

                  <h3 className="activity-card-title">{act.title}</h3>
                  <p className="activity-card-desc">{act.desc}</p>

                  <div className="activity-card-footer">
                    <a
                      href={act.ctaHref}
                      onClick={(e) => handleHashNav(e, act.ctaHref)}
                      className="activity-action-link"
                    >
                      <span>{act.ctaLabel}</span>
                      <ArrowRight size={15} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Band 2B: Annual Mahotsavs & Scheduled Events */}
      <section id="events" className="section events-calendar-section section-alt">
        <div className="container">
          <div className="section-header">
            <div className="badge-tag">
              <Calendar size={14} />
              <span>पावन बौद्ध पर्व, वार्षिक महामहोत्सव व शिविर</span>
            </div>
            <h2 className="section-title">वार्षिक धम्म कार्यक्रम एवं महामहोत्सव</h2>
            <div className="title-ornament">
              <span className="dharma-wheel">☸</span>
            </div>
            <p className="section-subtitle">
              सारनाथ एवं देश के विभिन्न प्रांतों में आयोजित होने वाले आगामी बौद्ध सम्मेलनों, दीक्षा महोत्सवों व ध्यान शिविरों की अधिकृत तिथियां।
            </p>
          </div>

          <div className="events-grid">
            {UPCOMING_EVENTS.map((event) => (
              <article key={event.id} className="event-card">
                <div className="event-date-column">
                  <div className="event-badge-tag">{event.badge}</div>
                  <div className="event-type-pill">{event.type}</div>
                </div>

                <div className="event-info-column">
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

                  <div className="event-card-actions">
                    <a
                      href="#forms"
                      onClick={(e) => handleHashNav(e, '#forms')}
                      className="btn btn-outline btn-sm"
                    >
                      <Sparkles size={14} />
                      <span>सहभागिता पंजीकरण (RSVP)</span>
                    </a>
                    <span className="event-free-tag">
                      <CheckCircle2 size={13} color="var(--color-success)" />
                      <span>सभी हेतु निःशुल्क प्रवेश</span>
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
