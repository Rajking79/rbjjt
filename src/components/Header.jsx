import React, { useState } from 'react';
import { 
  Sun, Moon, Menu, X, Heart
} from 'lucide-react';
import { TRUST_INFO } from '../data/trustData';
import logoHD from '../assets/rbjjt-logo-hd.jpg';

export function Header({ 
  theme, 
  setTheme, 
  currentPage = 'home',
  onNavigate,
  onOpenDonateModal
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('rbjjt_theme', newTheme);
  };

  const navLinks = [
    { name: "मुख्य पृष्ठ", href: "#home", page: "home" },
    { name: "5 स्तंभ", href: "#pillars", page: "pillars" },
    { name: "दैनिक वंदना", href: "#vandana", page: "vandana" },
    { name: "धम्माचार्य व कार्यक्रम", href: "#dhammadhikari", page: "dhammadhikari" },
    { name: "ऑनलाइन फॉर्म", href: "#forms", page: "forms" },
    { name: "संपर्क व सहायता", href: "#contact", page: "contact" },
  ];

  const scrollToSection = (e, href) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      setMobileMenuOpen(false);
      if (onNavigate) {
        onNavigate(href);
      } else {
        window.location.hash = href;
      }
    }
  };

  return (
    <>
      {/* Main Sticky Navbar */}
      <header className="navbar-sticky">
        <div className="container nav-container">
          {/* Brand Logo & Name */}
          <a href="#home" onClick={(e) => scrollToSection(e, '#home')} className="nav-brand">
            <div className="brand-logo-wrap">
              <img 
                src={logoHD} 
                alt="RBJJT Logo" 
                className="brand-logo-img"
              />
            </div>
            <div className="brand-text">
              <h1>राष्ट्रीय बौद्ध जन जागरण ट्रस्ट</h1>
              <span>{TRUST_INFO.shortName} • {TRUST_INFO.regNo}</span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav>
            <ul className="nav-links">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    onClick={(e) => scrollToSection(e, link.href)}
                    className={`nav-link ${currentPage === link.page ? 'active' : ''}`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Action Buttons */}
          <div className="nav-actions">
            {/* Theme Toggle */}
            <button 
              onClick={toggleTheme} 
              className="theme-toggle-btn"
              aria-label="Toggle Theme"
              title={theme === 'dark' ? "लाइट मोड चालू करें" : "डार्क मोड चालू करें"}
            >
              {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
            </button>

            {/* Donate CTA button */}
            <button 
              onClick={onOpenDonateModal} 
              className="btn btn-gold btn-sm pulse-animation btn-donate-desktop"
            >
              <Heart size={16} fill="#FFF" />
              <span>सहयोग / दान करें</span>
            </button>

            {/* Mobile Hamburger Button */}
            <button 
              onClick={() => setMobileMenuOpen(true)}
              className="hamburger-btn"
              aria-label="Open Navigation Menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <div 
        className={`drawer-overlay ${mobileMenuOpen ? 'open' : ''}`}
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* Mobile Drawer Menu */}
      <aside className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div className="brand-logo-wrap" style={{ width: '46px', height: '46px' }}>
              <img src={logoHD} alt="RBJJT Logo" className="brand-logo-img" />
            </div>
            <div>
              <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', color: 'var(--color-primary)' }}>RBJJT</h4>
              <span style={{ fontSize: '0.75rem', color: 'var(--color-gold-dark)' }}>सारनाथ, वाराणसी</span>
            </div>
          </div>
          <button 
            onClick={() => setMobileMenuOpen(false)}
            className="theme-toggle-btn"
            aria-label="Close Menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav style={{ flexGrow: 1 }}>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {navLinks.map((link) => (
              <li key={link.name}>
                <a 
                  href={link.href} 
                  onClick={(e) => scrollToSection(e, link.href)}
                  style={{ 
                    display: 'block', 
                    padding: '0.75rem 0.5rem', 
                    fontSize: '1.05rem', 
                    fontWeight: 600, 
                    borderBottom: '1px dashed var(--color-border-light)' 
                  }}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <button 
            onClick={() => { setMobileMenuOpen(false); onOpenDonateModal(); }} 
            className="btn btn-gold" 
            style={{ width: '100%' }}
          >
            <Heart size={18} fill="#FFF" />
            <span>सहयोग / दान करें</span>
          </button>
        </div>
      </aside>
    </>
  );
}
