import React from 'react';
import { Heart, Phone, Mail, MapPin } from 'lucide-react';
import { TRUST_INFO } from '../data/trustData';
import { FooterMeadowScenery } from './FooterMeadowScenery';
import logoHD from '../assets/rbjjt-logo-hd.jpg';

export function Footer({ onNavigate, onOpenDonateModal, onOpenAdminPanel }) {
  const scrollToSection = (e, href) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      if (onNavigate) {
        onNavigate(href);
      } else {
        window.location.hash = href;
      }
    }
  };

  return (
    <footer className="site-footer footer-elevated-light footer-with-scenery">
      {/* Side Tree Branches & Rolling Bottom Meadow Grass */}
      <FooterMeadowScenery />

      <div className="container footer-scenery-container">
        <div className="footer-grid">
          {/* Col 1: Brand Info */}
          <div className="footer-brand">
            <div className="footer-brand-head">
              <div className="brand-logo-wrap footer-logo-wrap">
                <img
                  src={logoHD}
                  alt="RBJJT Logo"
                  className="brand-logo-img"
                />
              </div>
              <div>
                <h3>{TRUST_INFO.nameHi}</h3>
                <span className="footer-reg-badge">{TRUST_INFO.regNo} • सारनाथ, वाराणसी</span>
              </div>
            </div>

            <p className="footer-desc">
              भगवान बुद्ध के कल्याणकारी धम्म, शील, समाधि व प्रज्ञा के प्रचार तथा समता, शिक्षा और करुणा पर आधारित प्रबुद्ध समाज के निर्माण हेतु निरंतर सेवारत।
            </p>
          </div>

          {/* Col 2: Navigation Pages */}
          <div className="footer-links-col">
            <h4>वेबसाइट पृष्ठ</h4>
            <ul className="footer-links-list">
              <li><a href="#home" onClick={(e) => scrollToSection(e, '#home')}>मुख्य पृष्ठ</a></li>
              <li><a href="#pillars" onClick={(e) => scrollToSection(e, '#pillars')}>5 आधार व कार्य योजना</a></li>
              <li><a href="#vandana" onClick={(e) => scrollToSection(e, '#vandana')}>दैनिक बुद्ध वंदना</a></li>
              <li><a href="#dhammadhikari" onClick={(e) => scrollToSection(e, '#dhammadhikari')}>धम्माचार्य व कार्यक्रम</a></li>
              <li><a href="#contact" onClick={(e) => scrollToSection(e, '#contact')}>संपर्क, डाउनलोड व FAQs</a></li>
            </ul>
          </div>

          {/* Col 3: Online Forms */}
          <div className="footer-links-col">
            <h4>ऑनलाइन सेवाएँ</h4>
            <ul className="footer-links-list">
              <li><a href="#forms" onClick={(e) => scrollToSection(e, '#forms')}>धम्माचार्य आवेदन पत्र</a></li>
              <li><a href="#forms" onClick={(e) => scrollToSection(e, '#forms')}>आवाह-विवाह बायोडाटा</a></li>
              <li><a href="#forms" onClick={(e) => scrollToSection(e, '#forms')}>दीक्षा एवं प्रमाण-पत्र</a></li>
              <li>
                <button
                  type="button"
                  onClick={onOpenDonateModal}
                  className="footer-donate-link"
                >
                  <Heart size={14} fill="currentColor" />
                  <span>ऑनलाइन दान एवं रसीद</span>
                </button>
              </li>
              {onOpenAdminPanel && (
                <li>
                  <button
                    type="button"
                    onClick={onOpenAdminPanel}
                    className="footer-admin-link"
                  >
                    <span>प्रशासन अपलोड पैनल</span>
                  </button>
                </li>
              )}
            </ul>
          </div>

          {/* Col 4: Headquarters & Contact */}
          <div className="footer-links-col">
            <h4>मुख्यालय व संपर्क</h4>
            <div className="footer-contact-stack">
              <div className="footer-contact-row">
                <MapPin size={16} className="footer-contact-icon" />
                <span>{TRUST_INFO.headquarters}</span>
              </div>
              <div className="footer-contact-row">
                <Phone size={15} className="footer-contact-icon" />
                <a href={`tel:${TRUST_INFO.phone}`} className="footer-phone-link">
                  {TRUST_INFO.phone}
                </a>
              </div>
              <div className="footer-contact-row">
                <Mail size={15} className="footer-contact-icon" />
                <a href={`mailto:${TRUST_INFO.email}`} className="footer-email-link">
                  {TRUST_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom Strip */}
        <div className="footer-bottom-clean">
          <span>
            © {new Date().getFullYear()} {TRUST_INFO.nameHi} (RBJJT) • ऋषिपत्तन, सारनाथ, वाराणसी (उ.प्र.) — सर्वाधिकार सुरक्षित।
          </span>
        </div>
      </div>
    </footer>
  );
}
