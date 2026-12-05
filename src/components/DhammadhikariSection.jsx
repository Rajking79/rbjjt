import React from 'react';
import {
  Sparkles,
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
    <section id="dhammadhikari" className="dhamma-page-band">
      {/* Top Serene Header + In-Page Quick Navigation */}
      <div className="dhamma-page-intro">
        <div className="container">
          <div className="dhamma-intro-card">
            <span className="pillars-sanctuary-kicker">
              संगठन, सेवा एवं जन-जागरण • {TRUST_INFO.nameHi}
            </span>
            <h1 className="dhamma-page-title">
              धम्माचार्य, सेवा गतिविधियाँ एवं ट्रस्ट गैलरी
            </h1>
            <p className="dhamma-page-subtitle">
              विभिन्न जनपदों व ब्लॉक इकाइयों में सक्रिय धम्माचार्य उपासक गण, ट्रस्ट की नियमित जन-कल्याणकारी गतिविधियाँ, वार्षिक धम्म महोत्सव एवं पावन चित्र-वीडियो संकलन।
            </p>

            {/* Quick Section Jump Pills */}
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
                <span>नियमित गतिविधियाँ</span>
              </button>
              <button
                type="button"
                className="dhamma-jump-pill"
                onClick={() => scrollToBand('events')}
              >
                <Calendar size={15} />
                <span>आगामी कार्यक्रम</span>
              </button>
              <button
                type="button"
                className="dhamma-jump-pill"
                onClick={() => scrollToBand('gallery')}
              >
                <Images size={15} />
                <span>फोटो व वीडियो गैलरी</span>
              </button>
            </nav>
          </div>
        </div>
      </div>

      {/* Band 1A: Leaders Showcase */}
      <div id="dhammadhikari-team" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div className="badge-tag">
              <Sparkles size={14} />
              <span>धम्म सेवा में समर्पित पदाधिकारी</span>
            </div>
            <h2 className="section-title">प्रमुख धम्माचार्य एवं उपासक गण</h2>
            <div className="title-ornament">
              <span className="dharma-wheel">☸</span>
            </div>
            <p className="section-subtitle">
              जनपद और ब्लॉक स्तर पर ट्रस्ट की नीतियों, संस्कारों, ध्यान शिविरों व समाज सेवा का कुशल संचालन कर रहे हमारे प्रमुख पदाधिकारी
            </p>
          </div>

          <div className="leaders-grid">
            {LEADERS.map((leader, index) => (
              <article key={index} className="leader-card">
                <div className="leader-top-badge-row">
                  <span className="leader-level-pill">{leader.level}</span>
                </div>

                <div className="leader-avatar-wrap">
                  <img
                    src={leader.photo}
                    alt={leader.name}
                    className="leader-avatar-img"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = leader.fallbackPhoto;
                    }}
                  />
                </div>

                <h3 className="leader-name">{leader.name}</h3>
                <span className="leader-role">{leader.role}</span>

                <div className="leader-location-row">
                  <MapPin size={15} />
                  <span>{leader.area}</span>
                </div>

                {leader.focus && (
                  <div className="leader-focus-chip">
                    <ShieldCheck size={14} />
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
              </article>
            ))}
          </div>

          {/* Band 1B: Dhammacharya Seva Charter & Roles */}
          <div className="dhamma-roles-wrap">
            <div className="dhamma-roles-head">
              <h3>धम्माचार्य एवं क्षेत्रीय उपासक के मुख्य सेवा दायित्व</h3>
              <p>
                प्रत्येक धम्माचार्य अपने क्षेत्र में समाज सुधार, निःशुल्क शिक्षा और सम्यक आचरण के प्रचार हेतु निम्न 4 दायित्वों का निर्वहन करते हैं:
              </p>
            </div>

            <div className="dhamma-roles-grid">
              {DHAMMACHARYA_ROLES.map((item) => (
                <div key={item.id} className="dhamma-role-card">
                  <span className="dhamma-role-code">{item.code}</span>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Join CTA Banner */}
            <div className="dhamma-join-cta">
              <div className="dhamma-join-cta-text">
                <span className="dhamma-join-kicker">अपने ग्राम / ब्लॉक / जनपद में धम्म सेवा प्रारंभ करें</span>
                <h3>क्या आप भी धम्माचार्य या उपासक प्रतिनिधि के रूप में ट्रस्ट से जुड़ना चाहते हैं?</h3>
                <p>
                  शिक्षित, चरित्रवान व समाजसेवा के प्रति समर्पित महिला व पुरुष ऑनलाइन आवेदन कर अपने क्षेत्र में बाल संस्कार पाठशाला व बौद्ध संस्कार सेवा आरंभ कर सकते हैं।
                </p>
              </div>
              <div className="dhamma-join-cta-actions">
                <a
                  href="#forms"
                  onClick={(e) => handleHashLink(e, '#forms')}
                  className="btn btn-gold"
                >
                  <UserPlus size={17} />
                  <span>धम्माचार्य आवेदन फॉर्म</span>
                  <ArrowRight size={16} />
                </a>
                <a
                  href={`tel:${TRUST_INFO.phone}`}
                  className="btn btn-outline"
                >
                  <Phone size={16} />
                  <span>मुख्यालय: {TRUST_INFO.phone}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
