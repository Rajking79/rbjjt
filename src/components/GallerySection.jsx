import React, { useState } from 'react';
import { 
  Sparkles, Video, BookOpen, Calendar, BookMarked, Sun
} from 'lucide-react';
import { DHAMMA_VIDEOS, DHAMMA_DISCOURSES, BUDDHA_LITERATURE, UPOSATH_DAYS } from '../data/trustData';

export function GallerySection() {
  const [activeMainTab, setActiveMainTab] = useState('discourses'); // 'discourses' | 'uposath' | 'videos'

  return (
    <section id="gallery" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-tag">
            <Sparkles size={14} />
            <span>धम्मदेशना, पावन साहित्य, उपोसथ व वीडियो</span>
          </div>
          <h2 className="section-title">धम्मदेशना, साहित्य एवं साधना केंद्र</h2>
          <div className="title-ornament">
            <span className="dharma-wheel">☸</span>
          </div>
          <p className="section-subtitle">
            तथागत बुद्ध की पावन धम्मदेशना, त्रिपिटक साहित्य, मासिक उपोसथ शील कैलेंडर एवं ध्यान साधना वीडियो।
          </p>
        </div>

        {/* 3 Clean Non-Overlapping Tabs */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '0.75rem',
          flexWrap: 'wrap',
          marginBottom: '2.25rem'
        }}>
          <button
            onClick={() => setActiveMainTab('discourses')}
            className={`btn ${activeMainTab === 'discourses' ? 'btn-gold' : 'btn-outline'}`}
            style={{ borderRadius: '30px', padding: '0.65rem 1.4rem' }}
          >
            <BookOpen size={18} />
            <span>धम्मदेशना व साहित्य (Discourses)</span>
          </button>

          <button
            onClick={() => setActiveMainTab('uposath')}
            className={`btn ${activeMainTab === 'uposath' ? 'btn-gold' : 'btn-outline'}`}
            style={{ borderRadius: '30px', padding: '0.65rem 1.4rem' }}
          >
            <Calendar size={18} />
            <span>उपोसथ साधना कैलेंडर (Uposath)</span>
          </button>

          <button
            onClick={() => setActiveMainTab('videos')}
            className={`btn ${activeMainTab === 'videos' ? 'btn-gold' : 'btn-outline'}`}
            style={{ borderRadius: '30px', padding: '0.65rem 1.4rem' }}
          >
            <Video size={18} />
            <span>पावन वीडियो (Videos)</span>
          </button>
        </div>

        {/* TAB 1: Video Gallery */}
        {activeMainTab === 'videos' && (
          <div className="animate-fade-in">
            <div className="gallery-videos-grid">
              {DHAMMA_VIDEOS.map((vid) => (
                <div 
                  key={vid.id}
                  style={{
                    background: 'var(--color-surface)',
                    border: '1.5px solid var(--color-border)',
                    borderRadius: 'var(--radius-xl)',
                    overflow: 'hidden',
                    boxShadow: 'var(--shadow-md)',
                    transition: 'transform 0.3s ease, border-color 0.3s ease'
                  }}
                  className="video-showcase-card"
                >
                  {/* Video Player */}
                  <div style={{ position: 'relative', width: '100%', aspectRatio: '16/9', background: '#000' }}>
                    <video 
                      src={vid.videoUrl}
                      controls 
                      poster={vid.poster}
                      preload="metadata"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    >
                      आपका ब्राउज़र वीडियो को सपोर्ट नहीं करता।
                    </video>
                  </div>

                  {/* Video Details */}
                  <div style={{ padding: '1.4rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
                      <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-gold-dark)', background: 'rgba(217,119,6,0.1)', padding: '2px 8px', borderRadius: '10px' }}>
                        {vid.speaker}
                      </span>
                      <span style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
                        ⏱ {vid.duration}
                      </span>
                    </div>

                    <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.26rem', color: 'var(--color-primary)', marginBottom: '0.55rem' }}>
                      {vid.title}
                    </h4>

                    <p style={{ fontSize: '0.98rem', color: 'var(--color-text-main)', lineHeight: 1.72, margin: 0 }}>
                      {vid.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: Dhammadesana & Sacred Discourses */}
        {activeMainTab === 'discourses' && (
          <div className="animate-fade-in">
            {/* Sutta Gathas */}
            <div className="gallery-discourses-grid">
              {DHAMMA_DISCOURSES.map((disc) => (
                <div 
                  key={disc.id}
                  style={{
                    background: 'var(--color-surface)',
                    border: '1.5px solid var(--color-border)',
                    borderRadius: 'var(--radius-xl)',
                    padding: '1.75rem 1.5rem',
                    boxShadow: 'var(--shadow-sm)',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                    <span style={{
                      background: 'linear-gradient(135deg, var(--color-primary), var(--color-gold))',
                      color: '#FFF',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      padding: '3px 10px',
                      borderRadius: '12px'
                    }}>
                      ☸ {disc.theme}
                    </span>
                    <span style={{ fontSize: '0.84rem', color: 'var(--color-text-muted)', fontWeight: 600 }}>
                      {disc.source}
                    </span>
                  </div>

                  <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.28rem', color: 'var(--color-primary)', marginBottom: '0.85rem' }}>
                    {disc.sutta}
                  </h4>

                  {/* Pali Gatha */}
                  <div style={{
                    background: 'linear-gradient(135deg, rgba(109, 66, 38, 0.05), rgba(212, 117, 26, 0.09))',
                    borderLeft: '3.5px solid var(--color-gold)',
                    borderRadius: '0 var(--radius-md) var(--radius-md) 0',
                    padding: '0.95rem 1.15rem',
                    marginBottom: '1.1rem',
                    color: 'var(--color-primary)',
                    fontWeight: 600,
                    fontSize: '1.12rem',
                    fontStyle: 'normal',
                    lineHeight: 1.75
                  }}>
                    {disc.pali}
                  </div>

                  {/* Hindi Meaning */}
                  <div>
                    <strong style={{ fontSize: '0.9rem', color: 'var(--color-gold-dark)', display: 'block', marginBottom: '0.35rem' }}>
                      📖 पावन हिंदी भावार्थ:
                    </strong>
                    <p style={{ color: 'var(--color-text-main)', fontSize: '1.05rem', lineHeight: 1.82, margin: 0 }}>
                      {disc.meaning}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Buddha Kaun Hain Literature Feature */}
            <div className="gallery-literature-card" style={{ marginBottom: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
                <BookMarked size={22} color="var(--color-gold)" />
                <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-gold-dark)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  {BUDDHA_LITERATURE.badge}
                </span>
              </div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.52rem', color: 'var(--color-primary)', marginBottom: '0.6rem' }}>
                {BUDDHA_LITERATURE.title}
              </h3>
              <p style={{ color: 'var(--color-text-main)', fontSize: '1.06rem', lineHeight: 1.8, marginBottom: '1.5rem', maxWidth: '880px' }}>
                {BUDDHA_LITERATURE.desc}
              </p>

              <div className="gallery-literature-grid">
                {BUDDHA_LITERATURE.volumes.map((item, idx) => (
                  <div key={idx} style={{
                    background: 'var(--color-surface)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '1.35rem',
                    boxShadow: 'var(--shadow-sm)'
                  }}>
                    <span style={{
                      display: 'inline-block',
                      background: 'var(--color-gold-soft)',
                      color: 'var(--color-gold-dark)',
                      fontWeight: 700,
                      fontSize: '0.82rem',
                      padding: '3px 10px',
                      borderRadius: '8px',
                      marginBottom: '0.55rem'
                    }}>
                      {item.vol}
                    </span>
                    <h5 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.14rem', color: 'var(--color-primary)', marginBottom: '0.45rem' }}>
                      {item.title}
                    </h5>
                    <p style={{ color: 'var(--color-text-main)', fontSize: '0.96rem', lineHeight: 1.72, margin: 0 }}>
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: Uposath Calendar Feature */}
        {activeMainTab === 'uposath' && (
          <div className="animate-fade-in">
            <div className="gallery-uposath-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
                <Calendar size={22} color="var(--color-gold)" />
                <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--color-gold-dark)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  मासिक उपोसथ दिवस एवं अष्टांग शील साधना
                </span>
              </div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.48rem', color: 'var(--color-primary)', marginBottom: '0.45rem' }}>
                उपोसथ साधना कैलेंडर (RBJJT Sarnath)
              </h3>
              <p style={{ color: 'var(--color-text-main)', fontSize: '1.04rem', lineHeight: 1.75, marginBottom: '1.5rem' }}>
                तथागत बुद्ध के धम्म मार्ग पर चलने वाले प्रत्येक उपासक व उपासिका के लिए माह के चार पावन दिन उपोसथ शील धारण करना परम कल्याणकारी माना गया है:
              </p>

              <div className="gallery-uposath-grid">
                {UPOSATH_DAYS.map((uposath, idx) => (
                  <div key={idx} style={{
                    background: 'var(--color-bg)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '1.35rem',
                    position: 'relative'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                      <Sun size={16} color="var(--color-gold)" />
                      <h5 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.12rem', color: 'var(--color-primary)', margin: 0 }}>
                        {uposath.phase}
                      </h5>
                    </div>
                    <span style={{ fontSize: '0.85rem', color: 'var(--color-gold-dark)', fontWeight: 600, display: 'block', marginBottom: '0.55rem' }}>
                      {uposath.tithi} • {uposath.rule}
                    </span>
                    <p style={{ color: 'var(--color-text-main)', fontSize: '0.96rem', lineHeight: 1.7, margin: 0 }}>
                      {uposath.benefit}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
