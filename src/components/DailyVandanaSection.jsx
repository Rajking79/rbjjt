import React, { useState, useMemo, useRef } from 'react';
import {
  Sparkles, Volume2, VolumeX, Copy, Check, BookOpen,
  Heart, Sun, ChevronLeft, ChevronRight, Search, ChevronDown, ChevronUp
} from 'lucide-react';
import {
  PARITRANA_BOOK_META,
  PARITRANA_CATEGORIES,
  PARITRANA_CHAPTERS
} from '../data/paritranaBookData';

const SUBHEADING_LINES = new Set([
  'सरणागमन',
  'पञ्चसील',
  'दीप पूजा',
  'सुगन्ध पूजा',
  'पुष्प पूजा',
  'जल पूजा',
  'भोजन पूजा',
  'औषध पूजा',
  'देवता आराधना',
  'रतन सुत्तं',
]);

function isBenedictionLine(line) {
  const trimmed = line.trim();
  return (
    trimmed.startsWith('साधु ! साधु') ||
    trimmed.startsWith('एतेन सच्चेन सुवत्थि') ||
    trimmed.startsWith('‘एतेन सच्चेन सुवत्थि') ||
    trimmed.startsWith('नमो तस्स भगवतो') ||
    trimmed === '❖  ❖  ❖' ||
    trimmed === '❖ ❖ ❖' ||
    trimmed.includes('धम्मो हवे रक्खति धम्मचारी')
  );
}

function isSectionSubheading(line) {
  const trimmed = line.trim();
  return (
    SUBHEADING_LINES.has(trimmed) ||
    (trimmed.startsWith('• ') && trimmed.endsWith(':-'))
  );
}

/**
 * Formats multi-paragraph Pali & Hindi scripture passages cleanly into stanzas,
 * bold section subheadings, and centered closing benedictions.
 */
function FormattedPassage({ text, className }) {
  if (!text) return null;
  const blocks = text.split(/\n\n+/);

  return (
    <div className={`${className} vandana-formatted-passage`}>
      {blocks.map((block, bIdx) => {
        const lines = block.split('\n').map((l) => l.trimEnd());
        if (lines.length === 1 && isBenedictionLine(lines[0])) {
          return (
            <div key={bIdx} className="vandana-verse-benediction">
              {lines[0]}
            </div>
          );
        }

        if (lines.length === 1 && isSectionSubheading(lines[0])) {
          return (
            <h4 key={bIdx} className="vandana-sub-heading">
              {lines[0].replace(/\s*:-\s*$/, '')}
            </h4>
          );
        }

        const firstIsHeading = lines.length > 1 && isSectionSubheading(lines[0]);
        const lastIsBenediction = lines.length > 1 && isBenedictionLine(lines[lines.length - 1]);
        const bodyLines = lines.slice(firstIsHeading ? 1 : 0, lastIsBenediction ? -1 : undefined);

        return (
          <div key={bIdx} className="vandana-stanza-block">
            {firstIsHeading && (
              <h4 className="vandana-sub-heading">
                {lines[0].replace(/\s*:-\s*$/, '')}
              </h4>
            )}
            {bodyLines.length > 0 && (
              <p className="vandana-stanza-lines">
                {bodyLines.join('\n')}
              </p>
            )}
            {lastIsBenediction && (
              <div className="vandana-verse-benediction">
                {lines[lines.length - 1]}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function DailyVandanaSection() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeVandana, setActiveVandana] = useState(PARITRANA_CHAPTERS[0].id);
  const [copied, setCopied] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isTocExpanded, setIsTocExpanded] = useState(true);
  const [textSize, setTextSize] = useState('md'); // 'sm' | 'md' | 'lg'
  const readerCardRef = useRef(null);

  const categoryCounts = useMemo(() => {
    const counts = { all: PARITRANA_CHAPTERS.length, daily: 0, sutta: 0, blessing: 0 };
    PARITRANA_CHAPTERS.forEach((ch) => {
      if (counts[ch.category] !== undefined) counts[ch.category] += 1;
    });
    return counts;
  }, []);

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PARITRANA_CHAPTERS.filter((ch) => {
      const catMatch = activeCategory === 'all' || ch.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        ch.title.toLowerCase().includes(q) ||
        ch.subtitle.toLowerCase().includes(q) ||
        ch.categoryLabel.toLowerCase().includes(q) ||
        ch.chapterNo.includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  const currentIndex = useMemo(() => {
    const idx = PARITRANA_CHAPTERS.findIndex((v) => v.id === activeVandana);
    return idx >= 0 ? idx : 0;
  }, [activeVandana]);

  const current = PARITRANA_CHAPTERS[currentIndex] || PARITRANA_CHAPTERS[0];

  const handleSelectChapter = (id, scrollToReader = false) => {
    setActiveVandana(id);
    if (scrollToReader && readerCardRef.current) {
      const top = readerCardRef.current.getBoundingClientRect().top + window.pageYOffset - 92;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    setIsTocExpanded(true);
    const firstMatch = PARITRANA_CHAPTERS.find((ch) => catId === 'all' || ch.category === catId);
    if (firstMatch && catId !== 'all' && current.category !== catId) {
      setActiveVandana(firstMatch.id);
    }
  };

  const handlePrevChapter = () => {
    const prevIdx = (currentIndex - 1 + PARITRANA_CHAPTERS.length) % PARITRANA_CHAPTERS.length;
    handleSelectChapter(PARITRANA_CHAPTERS[prevIdx].id, true);
  };

  const handleNextChapter = () => {
    const nextIdx = (currentIndex + 1) % PARITRANA_CHAPTERS.length;
    handleSelectChapter(PARITRANA_CHAPTERS[nextIdx].id, true);
  };

  const handleCopy = () => {
    const parts = [`${current.title} (${PARITRANA_BOOK_META.title} — ${current.pageRef})`];
    if (current.pali) {
      parts.push(`\n[${current.paliHeading || 'मूल पालि पाठ'}]\n${current.pali}`);
    }
    if (current.hindi) {
      parts.push(`\n[${current.hindiHeading || 'सरल हिंदी भावार्थ'}]\n${current.hindi}`);
    }
    navigator.clipboard.writeText(parts.join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const playChime = () => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(432, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(216, ctx.currentTime + 3);

      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 3.5);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 3.6);
      setIsPlaying(true);
      setTimeout(() => setIsPlaying(false), 3600);
    } catch (e) {}
  };

  return (
    <section id="vandana" className="section daily-vandana-section">
      <div className="container">
        {/* Clean Serene Header */}
        <div className="section-header vandana-section-header">
          <div className="badge-tag animate-bounce-subtle">
            <Sun size={14} />
            <span>{PARITRANA_BOOK_META.title} • {PARITRANA_BOOK_META.subtitle}</span>
          </div>
          <h1 className="section-title">दैनिक बुद्ध वंदना एवं महापरित्राण पाठ</h1>
          <div className="title-ornament">
            <span className="dharma-wheel">☸</span>
          </div>
          <p className="section-subtitle">
            प्रातः एवं सायं नित्य पाठ हेतु सरणागमन, पंचशील, त्रिरत्न वंदना, बुद्ध पूजा, संपूर्ण महापरित्राण सुत्त तथा क्षमा-वंदना विधि के २७ पावन अध्याय।
          </p>
        </div>

        {/* Category Filter + Quick Search + TOC Toggle */}
        <div className="vandana-book-controls">
          <div className="vandana-category-bar" role="tablist" aria-label="वंदना श्रेणी">
            {PARITRANA_CATEGORIES.map((cat) => {
              const labelText = cat.id === 'all'
                ? `संपूर्ण पुस्तक (${categoryCounts.all})`
                : `${cat.label} (${categoryCounts[cat.id] || 0})`;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`vandana-cat-pill ${activeCategory === cat.id ? 'active' : ''}`}
                >
                  {labelText}
                </button>
              );
            })}
          </div>

          <div className="vandana-tools-right">
            <div className="vandana-search-wrap">
              <Search size={15} className="vandana-search-icon" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsTocExpanded(true);
                }}
                placeholder="अध्याय या सुत्त खोजें..."
                className="vandana-search-input"
                aria-label="वंदना अध्याय खोजें"
              />
            </div>

            <button
              type="button"
              onClick={() => setIsTocExpanded((v) => !v)}
              className="vandana-toc-toggle-btn"
              aria-expanded={isTocExpanded}
            >
              <BookOpen size={15} />
              <span>{isTocExpanded ? 'सूची समेटें' : 'अध्याय सूची'}</span>
              {isTocExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            </button>
          </div>
        </div>

        {/* Neat Uniform Table of Contents Grid */}
        {isTocExpanded && (
          <div className="vandana-toc-shell">
            {filteredChapters.length > 0 ? (
              <div className="vandana-toc-grid">
                {filteredChapters.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => handleSelectChapter(v.id, true)}
                    className={`vandana-toc-tile ${activeVandana === v.id ? 'active' : ''}`}
                  >
                    <span className="vandana-toc-num">{v.chapterNo}</span>
                    <span className="vandana-toc-name">{v.title}</span>
                  </button>
                ))}
              </div>
            ) : (
              <span className="vandana-toc-empty">इस खोज से कोई अध्याय नहीं मिला — कृपया दूसरा शब्द लिखें।</span>
            )}
          </div>
        )}

        {/* Main Reading Card (Preserving Original Serif/Sans Warm Sanctuary Format) */}
        <div ref={readerCardRef} className={`vandana-display-card vandana-scale-${textSize}`}>
          <div className="vandana-card-top">
            <div className="vandana-head-left">
              <span className="vandana-badge">
                अध्याय {current.chapterNo} • {current.categoryLabel} • {current.pageRef}
              </span>
              <h2 className="vandana-display-title">{current.title}</h2>
              <p className="vandana-display-desc">{current.subtitle}</p>
            </div>

            <div className="vandana-head-actions">
              <div className="vandana-font-controls" role="group" aria-label="अक्षर आकार">
                <button
                  type="button"
                  onClick={() => setTextSize('sm')}
                  className={`vandana-size-btn ${textSize === 'sm' ? 'active' : ''}`}
                  title="छोटा अक्षर"
                >
                  अ-
                </button>
                <button
                  type="button"
                  onClick={() => setTextSize('md')}
                  className={`vandana-size-btn ${textSize === 'md' ? 'active' : ''}`}
                  title="सामान्य अक्षर"
                >
                  अ
                </button>
                <button
                  type="button"
                  onClick={() => setTextSize('lg')}
                  className={`vandana-size-btn ${textSize === 'lg' ? 'active' : ''}`}
                  title="बड़ा अक्षर"
                >
                  अ+
                </button>
              </div>

              <button
                type="button"
                onClick={playChime}
                className={`btn btn-sm ${isPlaying ? 'btn-gold' : 'btn-outline'}`}
                title="ध्यान घंटी ध्वनि बजाएं"
              >
                {isPlaying ? <Volume2 size={16} /> : <VolumeX size={16} />}
                <span>{isPlaying ? 'ध्वनि जारी...' : 'पावन घंटी बजाएं'}</span>
              </button>

              <button
                type="button"
                onClick={handleCopy}
                className="btn btn-outline btn-sm"
                title="पाठ कॉपी करें"
              >
                {copied ? <Check size={16} color="#059669" /> : <Copy size={16} />}
                <span>{copied ? 'कॉपी हो गया!' : 'पाठ कॉपी करें'}</span>
              </button>
            </div>
          </div>

          {current.pali ? (
            <div className="vandana-content-grid">
              {/* Pali Stanza */}
              <div className="vandana-pali-box">
                <div className="box-sub-label">
                  <span className="dharma-dot">☸</span>
                  <span>{current.paliHeading || 'मूल पालि पाठ (Pali Chanting)'}</span>
                </div>
                <FormattedPassage text={current.pali} className="pali-verse-text" />
              </div>

              {/* Hindi Meaning */}
              <div className="vandana-hindi-box">
                <div className="box-sub-label">
                  <Heart size={14} color="var(--color-primary)" />
                  <span>{current.hindiHeading || 'सरल हिंदी भावार्थ (Hindi Meaning)'}</span>
                </div>
                <FormattedPassage text={current.hindi} className="hindi-verse-text" />
              </div>
            </div>
          ) : (
            <div className="vandana-single-wrap">
              <div className="vandana-hindi-box vandana-single-box">
                <div className="box-sub-label">
                  <Heart size={14} color="var(--color-primary)" />
                  <span>{current.hindiHeading || 'मूल हिंदी साधना पाठ'}</span>
                </div>
                <FormattedPassage text={current.hindi} className="hindi-verse-text" />
              </div>
            </div>
          )}

          {/* Bottom Sadhana Instruction */}
          <div className="vandana-card-bottom">
            <Sparkles size={16} color="var(--color-gold)" />
            <span>
              <strong>साधना निर्देश:</strong> शांत चित्त होकर आसन ग्रहण करें, दोनों हाथ जोड़कर मन में मैत्री और करुणा की भावना के साथ इन पावन सूत्रों का नित्य पाठ करें।
            </span>
          </div>

          {/* Closing Dharmapada Motto from Book Page 43 */}
          <div className="vandana-closing-motto">
            <span className="vandana-closing-pali">{PARITRANA_BOOK_META.closingQuotePali}</span>
            <span className="vandana-closing-hindi">{PARITRANA_BOOK_META.closingQuoteHindi}</span>
          </div>

          {/* Sequential Book Chapter Navigation */}
          <div className="vandana-chapter-nav">
            <button
              type="button"
              onClick={handlePrevChapter}
              className="btn btn-outline btn-sm"
            >
              <ChevronLeft size={16} />
              <span>पिछला अध्याय</span>
            </button>

            <span className="vandana-chapter-counter">
              अध्याय {currentIndex + 1} / {PARITRANA_CHAPTERS.length} • {current.pageRef}
            </span>

            <button
              type="button"
              onClick={handleNextChapter}
              className="btn btn-outline btn-sm"
            >
              <span>अगला अध्याय</span>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
