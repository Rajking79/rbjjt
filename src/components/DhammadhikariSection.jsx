import React from 'react';
import {
  Phone,
  MessageCircle,
  MapPin,
  Users,
  Calendar,
  Images,
  Activity,
  UserPlus,
  ShieldCheck,
  ArrowRight
} from 'lucide-react';
import { LEADERS, DHAMMACHARYA_ROLES, TRUST_INFO } from '../data/trustData';
import { CornerLotusOrnament } from './CornerLotusOrnament';
import { BodhiBranchCanopy } from './BodhiBranchCanopy';

export function DhammadhikariSection({ onNavigate }) {
  const scrollToBand = (elementId) => {
    const target = document.getElementById(elementId);
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.pageYOffset - 88;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  const handleHashLink = (e, href) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(href);
    } else {
      window.location.hash = href;
    }
  };

  return (
    <section id="dhammadhikari" className="founder-sanctuary-band dhamma-sanctuary-band">
      {/* Top Botanical Bodhi Canopy & 4 Corner Lotus Flourishes */}
      <BodhiBranchCanopy />
      <CornerLotusOrnament position="bottom-left" />
      <CornerLotusOrnament position="bottom-right" />

      <div id="dhammadhikari-team" className="founder-wide-container dhamma-sanctuary-container">
        {/* Serene Centered Heading + Quick In-Page Jump Strip */}
        <header className="dhamma-sanctuary-head">
          <span className="pillars-sanctuary-kicker">
            संगठन, सेवा एवं जन-जागरण • {TRUST_INFO.nameHi}
          </span>
          <h1 className="dhamma-sanctuary-title">
            प्रमुख धम्माचार्य, सेवा प्रकल्प एवं सचित्र गैलरी
          </h1>
          <p className="dhamma-sanctuary-subtitle">
            विभिन्न जनपदों व ब्लॉक इकाइयों में धम्म प्रचार, बाल शिक्षा, दहेज-मुक्त संस्कार व समाज सेवा कर रहे समर्पित पदाधिकारी एवं ट्रस्ट का सचित्र स्मृति संकलन
          </p>

          <nav className="dhamma-quick-nav" aria-label="पृष्ठ अनुभाग नेविगेशन">
            <button
              type="button"
              className="dhamma-jump-pill"
              onClick={() => scrollToBand('dhammadhikari-team')}
            >
              <Users size={15} />
              <span>धम्माचार्य पदाधिकारी</span>
            </button>
            <button
              type="button"
              className="dhamma-jump-pill"
              onClick={() => scrollToBand('activities')}
            >
              <Activity size={15} />
              <span>नियमित सेवा प्रकल्प</span>
            </button>
            <button
              type="button"
              className="dhamma-jump-pill"
              onClick={() => scrollToBand('events')}
            >
              <Calendar size={15} />
              <span>वार्षिक महामहोत्सव</span>
            </button>
            <button
              type="button"
              className="dhamma-jump-pill dhamma-jump-pill-accent"
              onClick={() => scrollToBand('gallery')}
            >
              <Images size={15} />
              <span>सचित्र गैलरी एल्बम</span>
            </button>
          </nav>
        </header>

        {/* Sanctuary Framed Portraits of Leaders */}
        <div className="leaders-sanctuary-grid">
          {LEADERS.map((leader, index) => (
            <article key={index} className="leader-sanctuary-card">
              <div className="leader-portrait-stage">
                <div className="leader-arch-frame">
                  <img
                    src={leader.photo}
                    alt={leader.name}
                    className="leader-arch-img"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = leader.fallbackPhoto;
                    }}
                  />
                </div>
                <span className="leader-unit-badge">{leader.level}</span>
              </div>

              <div className="leader-sanctuary-body">
                <h2 className="leader-name">{leader.name}</h2>
                <span className="leader-role">{leader.role}</span>

                <div className="leader-location-row">
                  <MapPin size={14} />
                  <span>{leader.area}</span>
                </div>

                {leader.focus && (
                  <div className="leader-focus-chip">
                    <ShieldCheck size={13} />
                    <span>{leader.focus}</span>
                  </div>
                )}

                <p className="leader-bio">{leader.bio}</p>

                <div className="leader-contact-bar">
                  <a
                    href={`tel:${leader.phone}`}
                    className="btn btn-outline btn-sm"
                    style={{ flex: 1 }}
                  >
                    <Phone size={15} />
                    <span>कॉल करें</span>
                  </a>
                  <a
                    href={`https://wa.me/${leader.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`नमो बुद्धाय ${leader.name} जी, मैं राष्ट्रीय बौद्ध जन जागरण ट्रस्ट (RBJJT) के कार्य व कार्यक्रम के विषय में जानकारी चाहता हूँ।`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-gold btn-sm"
                    style={{ flex: 1 }}
                  >
                    <MessageCircle size={15} />
                    <span>व्हाट्सएप</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Wide Hairline 4-Column Charter Strip (Matching Home Page Objectives Band) */}
      <div className="dhamma-duties-strip-wrap">
        <div className="hero-four-events-head">
          <span className="events-kicker">धम्माचार्य एवं क्षेत्रीय उपासक के ४ प्रमुख सेवा दायित्व</span>
        </div>

        <div className="hero-four-events-grid dhamma-duties-grid">
          {DHAMMACHARYA_ROLES.map((item) => (
            <div key={item.id} className="hero-event-card hero-objective-cell">
              <span className="hero-objective-num">{item.code}</span>
              <h3 className="hero-objective-title">{item.title}</h3>
              <p className="hero-objective-detail">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Serene Grounded Call-To-Action Strip */}
        <div className="dhamma-apply-ribbon">
          <div className="dhamma-apply-copy">
            <strong>अपने ग्राम, ब्लॉक या जनपद में धम्म सेवा प्रारंभ करें</strong>
            <span>बाल संस्कार पाठशाला व बौद्ध संस्कार सेवा से जुड़ने हेतु ऑनलाइन आवेदन उपलब्ध है।</span>
          </div>
          <div className="dhamma-apply-actions">
            <a
              href="#forms"
              onClick={(e) => handleHashLink(e, '#forms')}
              className="btn btn-gold btn-sm"
            >
              <UserPlus size={15} />
              <span>धम्माचार्य आवेदन फॉर्म</span>
              <ArrowRight size={15} />
            </a>
            <a href={`tel:${TRUST_INFO.phone}`} className="btn btn-outline btn-sm">
              <Phone size={14} />
              <span>{TRUST_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
