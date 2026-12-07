import React from 'react';
import { MapPin } from 'lucide-react';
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
  return (
    <section id="dhammadhikari" className="founder-sanctuary-band dhamma-sanctuary-bottom-band">
      <BodhiBranchCanopy />
      <CornerLotusOrnament position="bottom-left" />
      <CornerLotusOrnament position="bottom-right" />

      <div id="dhammadhikari-team" className="founder-wide-container">
        <div className="pillars-sanctuary-header dhamma-sanctuary-intro">
          <span className="pillars-sanctuary-kicker">
            संगठन व क्षेत्रीय समन्वय • {TRUST_INFO.nameHi}
          </span>
          <h2 className="pillars-sanctuary-title">
            प्रमुख धम्माचार्य एवं उपासक गण
          </h2>
          <p className="pillars-roadmap-subtitle dhamma-sanctuary-sub">
            विभिन्न जनपदों व ब्लॉक इकाइयों में ट्रस्ट के कार्यक्रमों, संस्कारों एवं जन-जागरण का संचालन कर रहे हमारे प्रमुख पदाधिकारी
          </p>
        </div>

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

              <h3 className="sanctuary-leader-name">{leader.name}</h3>

              <div className="sanctuary-leader-place">
                <MapPin size={14} />
                <span>{leader.area}</span>
              </div>

              <span className="hero-center-rule sanctuary-leader-rule" aria-hidden="true"></span>

              <p className="sanctuary-leader-bio">{leader.bio}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
