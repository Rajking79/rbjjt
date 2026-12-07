import React from 'react';
import {
  Phone,
  MessageCircle,
  MapPin,
  Users,
  Calendar,
  Images,
  Activity
} from 'lucide-react';
import { LEADERS, TRUST_INFO } from '../data/trustData';
import { CornerLotusOrnament } from './CornerLotusOrnament';
import { BodhiBranchCanopy } from './BodhiBranchCanopy';
import rbjjtLogoImg from '../assets/rbjjt-logo-hd.jpg';

const BodhiLeafMark = () => (
  <svg width="15" height="15" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M3 16 C4 8, 10 3, 17 3 C16 10, 11 16, 3 16 Z" fill="#A8BA82" stroke="#4A2E1B" strokeWidth="1.25" />
    <path d="M3 16 Q10 10 16 4" stroke="#4A2E1B" strokeWidth="0.9" />
  </svg>
);

export function DhammadhikariSection() {
  const scrollToBand = (elementId) => {
    const target = document.getElementById(elementId);
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.pageYOffset - 85;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <section id="dhammadhikari" className="founder-sanctuary-band dhamma-sanctuary-top-band">
      {/* Top Botanical Bodhi Canopy & Lower Corner Lotuses */}
      <BodhiBranchCanopy />
      <CornerLotusOrnament position="bottom-left" />
      <CornerLotusOrnament position="bottom-right" />

      <div id="dhammadhikari-team" className="founder-wide-container">
        {/* Clean Centered Sanctuary Header */}
        <header className="pillars-sanctuary-header dhamma-sanctuary-intro">
          <span className="pillars-sanctuary-kicker">
            संगठन, धम्माचार्य एवं सेवा कार्यक्रम • {TRUST_INFO.nameHi}
          </span>
          <h1 className="pillars-sanctuary-title">
            प्रमुख धम्माचार्य, गतिविधियाँ एवं ट्रस्ट गैलरी
          </h1>
          <p className="pillars-roadmap-subtitle dhamma-sanctuary-sub">
            जनपद व ब्लॉक इकाइयों में धम्म प्रचार, बाल शिक्षा, दहेज-मुक्त संस्कार व समाज सेवा में समर्पित हमारे प्रमुख पदाधिकारी एवं कार्यक्रम विवरण
          </p>

          <nav className="pillars-selector-strip dhamma-sanctuary-tabs" aria-label="पृष्ठ अनुभाग">
            <button
              type="button"
              onClick={() => scrollToBand('dhammadhikari-team')}
              className="pillar-tab-chip active"
            >
              <Users size={16} />
              <span>धम्माचार्य पदाधिकारी</span>
            </button>
            <button
              type="button"
              onClick={() => scrollToBand('activities')}
              className="pillar-tab-chip"
            >
              <Activity size={16} />
              <span>सेवा गतिविधियाँ</span>
            </button>
            <button
              type="button"
              onClick={() => scrollToBand('events')}
              className="pillar-tab-chip"
            >
              <Calendar size={16} />
              <span>आगामी कार्यक्रम</span>
            </button>
            <button
              type="button"
              onClick={() => scrollToBand('gallery')}
              className="pillar-tab-chip"
            >
              <Images size={16} />
              <span>फ़ोटो व वीडियो गैलरी</span>
            </button>
          </nav>
        </header>

        {/* Serene Medallion Portrait Grid */}
        <div className="sanctuary-leaders-grid">
          {LEADERS.map((leader, index) => (
            <article key={leader.id || index} className="sanctuary-leader-card">
              <div className="sanctuary-leader-halo">
                <img
                  src={leader.photo || rbjjtLogoImg}
                  alt={leader.name}
                  className="sanctuary-leader-img"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = leader.fallbackPhoto || rbjjtLogoImg;
                  }}
                />
              </div>

              <div className="sanctuary-card-kicker-row">
                <BodhiLeafMark />
                <span className="sanctuary-card-kicker">
                  {leader.level || 'जनपद इकाई'} • {leader.role}
                </span>
              </div>

              <h2 className="sanctuary-leader-name">{leader.name}</h2>

              <div className="sanctuary-leader-place">
                <MapPin size={14} />
                <span>{leader.area}</span>
              </div>

              <span className="hero-center-rule sanctuary-leader-rule" aria-hidden="true"></span>

              <p className="sanctuary-leader-bio">{leader.bio}</p>

              <div className="sanctuary-leader-actions">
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
      </div>
    </section>
  );
}
