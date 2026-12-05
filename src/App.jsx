import React, { useState, useEffect, useCallback } from 'react';
import { Home as HomeIcon, ChevronRight } from 'lucide-react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FounderSection } from './components/FounderSection';
import { AboutSection } from './components/AboutSection';
import { DailyVandanaSection } from './components/DailyVandanaSection';
import { DhammadhikariSection } from './components/DhammadhikariSection';
import { FormsSection } from './components/FormsSection';
import { DonationSection } from './components/DonationSection';
import { EventsCalendarSection } from './components/EventsCalendarSection';
import { GallerySection } from './components/GallerySection';
import { DownloadsSection } from './components/DownloadsSection';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { DonationModal } from './components/DonationModal';
import { AdminRecordsModal } from './components/AdminRecordsModal';
import { AudioChantPlayer } from './components/AudioChantPlayer';
import { ScrollToTop } from './components/ScrollToTop';
import { INITIAL_RECORDS } from './data/trustData';

const HASH_TO_PAGE = {
  '': { page: 'home', section: null, label: 'मुख्य पृष्ठ' },
  '#home': { page: 'home', section: null, label: 'मुख्य पृष्ठ' },
  '#founder': { page: 'home', section: 'founder', label: 'मुख्य पृष्ठ' },
  '#pillars': { page: 'pillars', section: null, label: '5 मुख्य स्तंभ व कार्य योजना' },
  '#about': { page: 'pillars', section: null, label: '5 मुख्य स्तंभ व कार्य योजना' },
  '#roadmap': { page: 'pillars', section: null, label: '5 मुख्य स्तंभ व कार्य योजना' },
  '#vandana': { page: 'vandana', section: null, label: 'दैनिक बुद्ध वंदना' },
  '#dhammadhikari': { page: 'dhammadhikari', section: null, label: 'धम्माचार्य एवं कार्यक्रम' },
  '#activities': { page: 'dhammadhikari', section: 'activities', label: 'धम्माचार्य एवं कार्यक्रम' },
  '#events': { page: 'dhammadhikari', section: 'events', label: 'धम्माचार्य एवं कार्यक्रम' },
  '#gallery': { page: 'dhammadhikari', section: 'gallery', label: 'धम्माचार्य एवं कार्यक्रम' },
  '#forms': { page: 'forms', section: null, label: 'ऑनलाइन आवेदन फॉर्म्स' },
  '#donate': { page: 'donate', section: null, label: 'सहयोग एवं दान' },
  '#contact': { page: 'contact', section: null, label: 'संपर्क, डाउनलोड एवं FAQs' },
  '#downloads': { page: 'contact', section: 'downloads', label: 'संपर्क, डाउनलोड एवं FAQs' },
  '#faqs': { page: 'contact', section: 'faqs', label: 'संपर्क, डाउनलोड एवं FAQs' }
};

function resolveRoute(hash) {
  const cleanHash = (hash || '').toLowerCase();
  return HASH_TO_PAGE[cleanHash] || HASH_TO_PAGE['#home'];
}

export function App() {
  const [theme, setTheme] = useState('light');
  const [route, setRoute] = useState(() => resolveRoute(window.location.hash));
  const [isDonateModalOpen, setIsDonateModalOpen] = useState(false);
  const [adminPanelState, setAdminPanelState] = useState({ open: false, tab: 'leaders' });
  const [, setRecordCount] = useState(INITIAL_RECORDS.length);

  const openAdminPanel = useCallback((tab = 'leaders') => {
    setAdminPanelState({ open: true, tab });
  }, []);

  // Sync route with browser hash & scroll appropriately
  useEffect(() => {
    const handleHashChange = () => {
      const next = resolveRoute(window.location.hash);
      setRoute(next);

      setTimeout(() => {
        if (next.section) {
          const target = document.getElementById(next.section);
          if (target) {
            const top = target.getBoundingClientRect().top + window.pageYOffset - 85;
            window.scrollTo({ top, behavior: 'smooth' });
            return;
          }
        }
        window.scrollTo({ top: 0, behavior: 'instant' });
      }, 40);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = useCallback((href) => {
    const targetHash = href.startsWith('#') ? href : `#${href}`;
    const next = resolveRoute(targetHash);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setRoute(next);
      if (next.section) {
        const el = document.getElementById(next.section);
        if (el) {
          const top = el.getBoundingClientRect().top + window.pageYOffset - 85;
          window.scrollTo({ top, behavior: 'smooth' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  // Initialize theme and records
  useEffect(() => {
    const savedTheme = localStorage.getItem('rbjjt_theme') || 'light';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);

    const savedRecords = localStorage.getItem('rbjjt_records');
    if (savedRecords) {
      try {
        const parsed = JSON.parse(savedRecords);
        setRecordCount(parsed.length);
      } catch(e) {}
    } else {
      localStorage.setItem('rbjjt_records', JSON.stringify(INITIAL_RECORDS));
      setRecordCount(INITIAL_RECORDS.length);
    }
  }, []);

  const handleRecordAdded = (newCount) => {
    setRecordCount(newCount);
  };

  return (
    <div className="app-layout">
      {/* Navigation Header */}
      <Header 
        theme={theme}
        setTheme={setTheme}
        currentPage={route.page}
        onNavigate={navigateTo}
        onOpenDonateModal={() => navigateTo('#donate')}
      />

      <main>
        {/* Sub-page Breadcrumb Navigation */}
        {route.page !== 'home' && (
          <div className="subpage-breadcrumb-bar">
            <div className="container subpage-breadcrumb-inner">
              <button
                type="button"
                onClick={() => navigateTo('#home')}
                className="breadcrumb-home-btn"
              >
                <HomeIcon size={15} />
                <span>मुख्य पृष्ठ</span>
              </button>
              <ChevronRight size={15} className="breadcrumb-sep" />
              <span className="breadcrumb-current">{route.label}</span>
            </div>
          </div>
        )}

        {/* PAGE 1: HOME (Short, Calm 1-2 Screen Overview: Hero + Founder) */}
        {route.page === 'home' && (
          <>
            <Hero />
            <FounderSection />
          </>
        )}

        {/* PAGE 2: 5 PILLARS & 5-TIER ROADMAP */}
        {route.page === 'pillars' && (
          <AboutSection 
            onOpenDonateModal={() => setIsDonateModalOpen(true)} 
          />
        )}

        {/* PAGE 3: DAILY VANDANA ONLY */}
        {route.page === 'vandana' && (
          <DailyVandanaSection />
        )}

        {/* PAGE 5: DHAMMACHARYA, ACTIVITIES, EVENTS & GALLERY */}
        {route.page === 'dhammadhikari' && (
          <>
            <DhammadhikariSection onNavigate={navigateTo} onOpenAdminPanel={openAdminPanel} />
            <EventsCalendarSection onNavigate={navigateTo} onOpenAdminPanel={openAdminPanel} />
            <GallerySection onNavigate={navigateTo} onOpenAdminPanel={openAdminPanel} />
          </>
        )}

        {/* PAGE 6: ONLINE APPLICATION FORMS */}
        {route.page === 'forms' && (
          <FormsSection 
            onRecordAdded={handleRecordAdded} 
          />
        )}

        {/* PAGE 7: DONATION & VERIFIED RECEIPT */}
        {route.page === 'donate' && (
          <DonationSection />
        )}

        {/* PAGE 8: CONTACT, DOWNLOADS & FAQS */}
        {route.page === 'contact' && (
          <>
            <ContactSection />
            <DownloadsSection />
            <FAQSection />
          </>
        )}
      </main>

      {/* Footer */}
      <Footer 
        onNavigate={navigateTo}
        onOpenDonateModal={() => navigateTo('#donate')}
        onOpenAdminPanel={() => openAdminPanel('leaders')}
      />

      {/* Pop-up Modals */}
      <DonationModal 
        isOpen={isDonateModalOpen}
        onClose={() => setIsDonateModalOpen(false)}
      />

      <AdminRecordsModal
        isOpen={adminPanelState.open}
        initialTab={adminPanelState.tab}
        onClose={() => setAdminPanelState((prev) => ({ ...prev, open: false }))}
      />

      {/* Floating Scroll to Top Button */}
      <ScrollToTop />

      {/* Meditative Ambient Chime Player & Floating Support Dock */}
      <AudioChantPlayer />
    </div>
  );
}

export default App;
