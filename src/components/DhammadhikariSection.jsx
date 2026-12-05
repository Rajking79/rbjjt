import React from 'react';
import {
  Phone,
  MessageCircle,
  MapPin,
  Users,
  Calendar,
  Images,
  Video,
  Activity,
  Upload,
  UserPlus,
  ShieldCheck,
  Radio
} from 'lucide-react';
import { TRUST_INFO } from '../data/trustData';
import rbjjtLogoImg from '../assets/rbjjt-logo-hd.jpg';
import { useLivePortalData } from '../utils/livePortalStore';

export function DhammadhikariSection({ onNavigate, onOpenAdminPanel }) {
  const { leaders, activities, events, photos, videos } = useLivePortalData();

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
    <section id="dhammadhikari" className="dhamma-live-page-top">
      {/* Compact Fixed Control Header Bar */}
      <div className="dhamma-fixed-header-band">
        <div className="container">
          <div className="dhamma-fixed-header-inner">
            <div className="dhamma-header-copy">
              <div className="dhamma-live-pill">
                <Radio size={13} />
                <span>रियल-टाइम लाइव अपडेट पैनल जुड़ा हुआ</span>
              </div>
              <h1 className="dhamma-fixed-title">धम्माचार्य, गतिविधियाँ एवं मीडिया गैलरी</h1>
              <p className="dhamma-fixed-subtitle">
                पैनल से अपलोड किए गए ट्रस्ट के धम्माचार्य पदाधिकारी, सेवा गतिविधियाँ, कार्यक्रम व फ़ोटो-वीडियो यहाँ तुरंत लाइव प्रदर्शित होते हैं।
              </p>
            </div>

            <div className="dhamma-header-actions">
              <button
                type="button"
                onClick={() => onOpenAdminPanel && onOpenAdminPanel('leaders')}
                className="btn btn-gold btn-sm"
              >
                <Upload size={15} />
                <span>पैनल से अपलोड करें (Admin)</span>
              </button>
              <a
                href="#forms"
                onClick={(e) => handleHashLink(e, '#forms')}
                className="btn btn-outline btn-sm"
              >
                <UserPlus size={15} />
                <span>धम्माचार्य आवेदन</span>
              </a>
            </div>
          </div>

          {/* Fixed Quick Navigation Bar */}
          <nav className="dhamma-fixed-nav-strip" aria-label="पृष्ठ अनुभाग">
            <button
              type="button"
              onClick={() => scrollToBand('dhammadhikari-team')}
              className="dhamma-nav-chip"
            >
              <Users size={15} />
              <span>धम्माचार्य ({leaders.length})</span>
            </button>
            <button
              type="button"
              onClick={() => scrollToBand('activities')}
              className="dhamma-nav-chip"
            >
              <Activity size={15} />
              <span>गतिविधियाँ व कार्यक्रम ({activities.length + events.length})</span>
            </button>
            <button
              type="button"
              onClick={() => scrollToBand('gallery')}
              className="dhamma-nav-chip"
            >
              <Images size={15} />
              <span>फ़ोटो गैलरी ({photos.length})</span>
            </button>
            <button
              type="button"
              onClick={() => scrollToBand('gallery')}
              className="dhamma-nav-chip"
            >
              <Video size={15} />
              <span>वीडियो गैलरी ({videos.length})</span>
            </button>
          </nav>
        </div>
      </div>

      {/* Section 1: Fixed Real-Time Dhammacharya Grid */}
      <div id="dhammadhikari-team" className="section section-alt">
        <div className="container">
          <div className="fixed-section-bar">
            <div>
              <h2 className="fixed-section-heading">प्रमुख धम्माचार्य एवं उपासक गण</h2>
              <p className="fixed-section-sub">
                विभिन्न जनपदों व क्षेत्रों में ट्रस्ट की नीतियों, संस्कारों व जन-जागरण सेवा का संचालन कर रहे पदाधिकारी
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenAdminPanel && onOpenAdminPanel('leaders')}
              className="btn btn-outline btn-sm"
            >
              <Upload size={14} />
              <span>नए धम्माचार्य जोड़ें</span>
            </button>
          </div>

          <div className="leaders-fixed-grid">
            {leaders.map((leader) => (
              <article key={leader.id || leader.name} className="leader-fixed-card">
                <div className="leader-fixed-top">
                  <span className="leader-level-chip">{leader.level || 'जनपद इकाई'}</span>
                  {leader.isCustom && <span className="live-new-tag">लाइव अपलोड</span>}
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
        </div>
      </div>
    </section>
  );
}
