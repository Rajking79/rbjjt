import React from 'react';
import {
  Sparkles,
  Phone,
  MessageCircle,
  MapPin,
  Users,
  Calendar,
  Images,
  Video,
  Activity,
  UserPlus,
  ShieldCheck,
  ArrowRight
} from 'lucide-react';
import { LEADERS, DHAMMACHARYA_ROLES, TRUST_INFO } from '../data/trustData';
import rbjjtLogoImg from '../assets/rbjjt-logo-hd.jpg';

export function DhammadhikariSection({ onNavigate }) {
  const scrollToBand = (elementId) => {
    const target = document.getElementById(elementId);
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.pageYOffset - 85;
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
    <section id="dhammadhikari" className="dhamma-public-section">
      {/* Clean Top Quick-Jump Strip */}
      <div className="dhamma-top-nav-band">
        <div className="container">
          <div className="section-header" style={{ marginBottom: '1.25rem' }}>
            <div className="badge-tag">
              <Sparkles size={14} />
              <span>{TRUST_INFO.nameHi} • संगठन एवं कार्यक्रम</span>
            </div>
            <h1 className="section-title">प्रमुख धम्माचार्य, गतिविधियाँ एवं गैलरी</h1>
            <div className="title-ornament">
              <span className="dharma-wheel">☸</span>
            </div>
            <p className="section-subtitle">
              जनपद व ब्लॉक स्तर पर सेवारत ट्रस्ट के प्रमुख धम्माचार्य पदाधिकारी, नियमित जन-कल्याणकारी गतिविधियाँ, वार्षिक महोत्सव एवं फोटो-वीडियो संकलन
            </p>
          </div>

          <nav className="dhamma-fixed-nav-strip dhamma-centered-nav" aria-label="पृष्ठ अनुभाग नेविगेशन">
            <button
              type="button"
              onClick={() => scrollToBand('dhammadhikari-team')}
              className="dhamma-nav-chip"
            >
              <Users size={15} />
              <span>धम्माचार्य पदाधिकारी</span>
            </button>
            <button
              type="button"
              onClick={() => scrollToBand('activities')}
              className="dhamma-nav-chip"
            >
              <Activity size={15} />
              <span>ट्रस्ट की गतिविधियाँ</span>
            </button>
            <button
              type="button"
              onClick={() => scrollToBand('events')}
              className="dhamma-nav-chip"
            >
              <Calendar size={15} />
              <span>आगामी कार्यक्रम</span>
            </button>
            <button
              type="button"
              onClick={() => scrollToBand('gallery')}
              className="dhamma-nav-chip"
            >
              <Images size={15} />
              <span>फोटो व वीडियो गैलरी</span>
            </button>
          </nav>
        </div>
      </div>

      {/* Section 1: Fixed Dhammacharya & Leaders Grid */}
      <div id="dhammadhikari-team" className="section section-alt">
        <div className="container">
          <div className="fixed-section-bar">
            <div>
              <h2 className="fixed-section-heading">प्रमुख धम्माचार्य एवं उपासक गण</h2>
              <p className="fixed-section-sub">
                विभिन्न जनपदों व ब्लॉकों में ट्रस्ट के धम्म प्रचार, संस्कार और समाज सेवा का संचालन कर रहे प्रमुख पदाधिकारी
              </p>
            </div>
            <a
              href="#forms"
              onClick={(e) => handleHashLink(e, '#forms')}
              className="btn btn-gold btn-sm"
            >
              <UserPlus size={14} />
              <span>धम्माचार्य आवेदन करें</span>
            </a>
          </div>

          <div className="leaders-fixed-grid">
            {LEADERS.map((leader, index) => (
              <article key={leader.id || index} className="leader-fixed-card">
                <div className="leader-fixed-top">
                  <span className="leader-level-chip">{leader.level || 'जनपद इकाई'}</span>
                </div>

                <div className="leader-fixed-avatar-wrap">
                  <img
                    src={leader.photo || rbjjtLogoImg}
                    alt={leader.name}
                    className="leader-fixed-avatar"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = leader.fallbackPhoto || rbjjtLogoImg;
                    }}
                  />
                </div>

                <h3 className="leader-name">{leader.name}</h3>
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
                    href={`https://wa.me/${String(leader.phone || TRUST_INFO.phone).replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`नमो बुद्धाय ${leader.name} जी, मैं राष्ट्रीय बौद्ध जन जागरण ट्रस्ट (RBJJT) के कार्य व कार्यक्रम के विषय में संपर्क करना चाहता हूँ।`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-gold btn-sm"
                    style={{ flex: 1 }}
                  >
                    <MessageCircle size={15} />
                    <span>व्हाट्सएप</span>
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* 4-Column Charter Duties + Join Invite */}
          <div className="dhamma-duties-strip-wrap">
            <div className="hero-four-events-head">
              <span className="events-kicker">धम्माचार्य एवं क्षेत्रीय उपासक के ४ प्रमुख सेवा दायित्व</span>
            </div>

            <div className="hero-four-events-grid">
              {DHAMMACHARYA_ROLES.map((item) => (
                <div key={item.id} className="hero-event-card hero-objective-cell">
                  <span className="hero-objective-num">{item.code}</span>
                  <h4 className="hero-objective-title">{item.title}</h4>
                  <p className="hero-objective-detail">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="dhamma-apply-ribbon">
              <div className="dhamma-apply-copy">
                <strong>अपने ग्राम, ब्लॉक या जनपद में धम्म सेवा प्रारंभ करें</strong>
                <span>बाल संस्कार पाठशाला व बौद्ध संस्कार सेवा से जुड़ने हेतु ऑनलाइन आवेदन पत्र उपलब्ध है।</span>
              </div>
              <a
                href="#forms"
                onClick={(e) => handleHashLink(e, '#forms')}
                className="btn btn-gold btn-sm"
              >
                <UserPlus size={15} />
                <span>धम्माचार्य आवेदन फॉर्म भरें</span>
                <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
