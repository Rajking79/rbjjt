import React, { useState, useMemo, useRef } from 'react';
import {
  Volume2, VolumeX, Copy, Check, ChevronLeft, ChevronRight, Search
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
 * Renders pure, borderless book passages on the clean background with
 * crisp section headings, balanced stanza breaks, and understated benedictions.
 */
function FormattedPassage({ text, className = '' }) {
  if (!text) return null;
  const blocks = text.split(/\n\n+/);

  return (
    <div className={`vandana-formatted-passage ${className}`.trim()}>
      {blocks.map((block, bIdx) => {
        const lines = block.split('\n').map((l) => l.trimEnd());
        if (lines.length === 1 && isBenedictionLine(lines[0])) {
          return (
            <p key={bIdx} className="vandana-plain-benediction">
              {lines[0]}
            </p>
          );
        }

        if (lines.length === 1 && isSectionSubheading(lines[0])) {
          return (
            <h4 key={bIdx} className="vandana-plain-subheading">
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
              <h4 className="vandana-plain-subheading">
                {lines[0].replace(/\s*:-\s*$/, '')}
              </h4>
            )}
            {bodyLines.length > 0 && (
              <p className="vandana-stanza-lines">
                {bodyLines.join('\n')}
              </p>
            )}
            {lastIsBenediction && (
              <p className="vandana-plain-benediction">
                {lines[lines.length - 1]}
              </p>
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
  const readerRef = useRef(null);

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
    if (scrollToReader && readerRef.current) {
      const top = readerRef.current.getBoundingClientRect().top + window.pageYOffset - 92;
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
    <section id="vandana" className="vandana-editorial-page">
      <div className="container">
        {/* Clean Text-Only Editorial Header (Zero Pill Badges or Shapes) */}
        <header className="vandana-clean-header">
          <span className="vandana-clean-kicker">
            {PARITRANA_BOOK_META.title} • {PARITRANA_BOOK_META.subtitle}
          </span>
          <h1 className="vandana-clean-title">दैनिक बुद्ध वंदना एवं महापरित्राण पाठ</h1>
          <span className="vandana-clean-rule" aria-hidden="true"></span>
          <p className="vandana-clean-subtitle">
            सरणागमन, पंचशील, त्रिरत्न वंदना, बुद्ध पूजा, संपूर्ण महापरित्राण सुत्त तथा क्षमा-वंदना विधि के २७ अध्याय — साफ़ पालि व हिंदी रूप में।
          </p>
        </header>

        {/* Borderless Category Underline Tabs + Underline Search */}
        <div className="vandana-clean-controls">
          <div className="vandana-cat-underline-bar" role="tablist" aria-label="वंदना श्रेणी">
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
                  className={`vandana-cat-text-tab ${activeCategory === cat.id ? 'active' : ''}`}
                >
                  {labelText}
                </button>
              );
            })}
          </div>

          <div className="vandana-clean-tools">
            <div className="vandana-underline-search">
              <Search size={14} className="vandana-underline-search-icon" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsTocExpanded(true);
                }}
                placeholder="अध्याय खोजें..."
                className="vandana-underline-input"
                aria-label="वंदना अध्याय खोजें"
              />
            </div>

            <button
              type="button"
              onClick={() => setIsTocExpanded((v) => !v)}
              className="vandana-text-action"
              aria-expanded={isTocExpanded}
            >
              {isTocExpanded ? 'सूची छुपाएं' : 'अध्याय सूची दिखाएं'}
            </button>
          </div>
        </div>

        {/* Clean Borderless Book Index (Pure Text on Background, Zero Card Boxes) */}
        {isTocExpanded && (
          <nav className="vandana-toc-plain-wrap" aria-label="पुस्तक अनुक्रमणिका">
            {filteredChapters.length > 0 ? (
              <div className="vandana-toc-plain-grid">
                {filteredChapters.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => handleSelectChapter(v.id, true)}
                    className={`vandana-toc-plain-link ${activeVandana === v.id ? 'active' : ''}`}
                  >
                    <span className="vandana-toc-plain-no">{v.chapterNo}.</span>
                    <span className="vandana-toc-plain-title">{v.title}</span>
                  </button>
                ))}
              </div>
            ) : (
              <p className="vandana-toc-empty">इस खोज से कोई अध्याय नहीं मिला — कृपया दूसरा शब्द लिखें।</p>
            )}
          </nav>
        )}

        {/* Open-Book Clean Reading Canvas (Pure Background Color, Zero Card Boxes/Shapes) */}
        <article ref={readerRef} className={`vandana-reader-flow vandana-scale-${textSize}`}>
          <div className="vandana-passage-head">
            <div className="vandana-passage-meta">
              <span className="vandana-passage-kicker">
                अध्याय {current.chapterNo} • {current.categoryLabel} • {current.pageRef}
              </span>
              <h2 className="vandana-passage-title">{current.title}</h2>
              <p className="vandana-passage-subtitle">{current.subtitle}</p>
            </div>

            <div className="vandana-plain-actions">
              <div className="vandana-plain-size-row" role="group" aria-label="अक्षर आकार">
                <button
                  type="button"
                  onClick={() => setTextSize('sm')}
                  className={`vandana-plain-size-btn ${textSize === 'sm' ? 'active' : ''}`}
                  title="छोटा अक्षर"
                >
                  अ-
                </button>
                <button
                  type="button"
                  onClick={() => setTextSize('md')}
                  className={`vandana-plain-size-btn ${textSize === 'md' ? 'active' : ''}`}
                  title="सामान्य अक्षर"
                >
                  अ
                </button>
                <button
                  type="button"
                  onClick={() => setTextSize('lg')}
                  className={`vandana-plain-size-btn ${textSize === 'lg' ? 'active' : ''}`}
                  title="बड़ा अक्षर"
                >
                  अ+
                </button>
              </div>

              <button
                type="button"
                onClick={playChime}
                className={`vandana-text-action ${isPlaying ? 'active' : ''}`}
                title="ध्यान घंटी ध्वनि बजाएं"
              >
                {isPlaying ? <Volume2 size={15} /> : <VolumeX size={15} />}
                <span>{isPlaying ? 'ध्वनि जारी...' : 'पावन घंटी'}</span>
              </button>

              <button
                type="button"
                onClick={handleCopy}
                className="vandana-text-action"
                title="पाठ कॉपी करें"
              >
                {copied ? <Check size={15} color="#059669" /> : <Copy size={15} />}
                <span>{copied ? 'कॉपी हो गया' : 'पाठ कॉपी करें'}</span>
              </button>
            </div>
          </div>

          {current.pali ? (
            <div className="vandana-columns-clean">
              <div className="vandana-clean-col vandana-clean-col-pali">
                <h3 className="vandana-col-heading">
                  {current.paliHeading || 'मूल पालि पाठ (Pali Chanting)'}
                </h3>
                <FormattedPassage text={current.pali} className="vandana-pali-verse" />
              </div>

              <div className="vandana-clean-col vandana-clean-col-hindi">
                <h3 className="vandana-col-heading">
                  {current.hindiHeading || 'सरल हिंदी भावार्थ (Hindi Meaning)'}
                </h3>
                <FormattedPassage text={current.hindi} className="vandana-hindi-verse" />
              </div>
            </div>
          ) : (
            <div className="vandana-single-clean">
              <h3 className="vandana-col-heading vandana-col-heading-center">
                {current.hindiHeading || 'मूल हिंदी साधना पाठ'}
              </h3>
              <FormattedPassage text={current.hindi} className="vandana-hindi-verse vandana-verse-centered" />
            </div>
          )}

          {/* Clean Closing Note & Chapter Pagination (Borderless, Hairline Dividers Only) */}
          <footer className="vandana-clean-footer">
            <p className="vandana-sadhana-line">
              <strong>साधना निर्देश:</strong> शांत चित्त होकर आसन ग्रहण करें, मन में मैत्री और करुणा की भावना के साथ नित्य पाठ करें।
            </p>
            <p className="vandana-closing-line">
              {PARITRANA_BOOK_META.closingQuotePali} — {PARITRANA_BOOK_META.closingQuoteHindi}
            </p>

            <div className="vandana-chapter-nav">
              <button
                type="button"
                onClick={handlePrevChapter}
                className="vandana-nav-link"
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
                className="vandana-nav-link"
              >
                <span>अगला अध्याय</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </footer>
        </article>
      </div>
    </section>
  );
}
