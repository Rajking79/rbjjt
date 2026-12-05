import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Volume2, VolumeX, Copy, Check, ChevronLeft, ChevronRight,
  BookOpen, Printer, RotateCcw
} from 'lucide-react';
import {
  PARITRANA_BOOK_META,
  PARITRANA_CHAPTERS
} from '../data/paritranaBookData';
import { TRUST_INFO } from '../data/trustData';
import { CornerLotusOrnament } from './CornerLotusOrnament';
import { BodhiBranchCanopy } from './BodhiBranchCanopy';

import logoHD from '../assets/rbjjt-logo-hd.jpg';
import founderCutout from '../assets/founder-cutout.png';
import pillarShikshaImg from '../assets/pillars/pillar-shiksha.png';
import pillarDikshaImg from '../assets/pillars/pillar-diksha.png';
import pillarSwasthyaImg from '../assets/pillars/pillar-swasthya.png';
import pillarSanskarImg from '../assets/pillars/pillar-sanskar.png';
import pillarSurakshaImg from '../assets/pillars/pillar-suraksha.png';

import bodhgayaImg from '../assets/places/bodhgaya.png';
import kushinagarImg from '../assets/places/kushinagar.png';
import lumbiniImg from '../assets/places/lumbini.png';
import myanmarImg from '../assets/places/myanmar-vipassana.png';
import rajgirImg from '../assets/places/rajgir.png';
import sankisaImg from '../assets/places/sankisa.png';
import sarnathImg from '../assets/places/sarnath.png';
import shravastiImg from '../assets/places/shravasti.png';
import vaishaliImg from '../assets/places/vaishali.png';

const CHAPTER_ARTWORK_MAP = {
  'paritrana-parichay': { rightArt: pillarShikshaImg, caption: 'प्रज्ञा व परित्राण ज्ञान' },
  'saranagamana-panchasila': { leftArt: pillarDikshaImg, rightArt: sarnathImg, caption: 'त्रिरत्न शरण व पंचशील' },
  'triratna-vandana': { rightArt: pillarDikshaImg, caption: 'बुद्ध • धम्म • संघ रत्न' },
  'saptabuddha-vandana': { rightArt: lumbiniImg, caption: 'पावन सप्तबुद्ध अनुस्मरण' },
  'arahanta-vandana': { rightArt: shravastiImg, caption: 'अरहन्त एवं सप्त महाथेर वंदना' },
  'trividh-chetiya-vandana': { leftArt: bodhgayaImg, rightArt: pillarDikshaImg, caption: 'पावन महाबोधि वृक्ष व चैत्य' },
  'buddha-puja-dual': { rightArt: pillarSanskarImg, caption: 'दीप, सुगन्ध, पुष्प व जल पूजा' },
  'ratana-sutta': { rightArt: vaishaliImg, caption: 'वैशाली — रतन सुत्तं पावन उपदेश' },
  'khandha-paritta': { leftArt: kushinagarImg, rightArt: pillarSwasthyaImg, caption: 'सर्वजीव मैत्री व अभय रक्षण' },
  'angulimala-paritta': { leftArt: shravastiImg, rightArt: pillarSurakshaImg, caption: 'अहिंसा सत्य-वचन रक्षण' },
  'maitri-sadhana': { leftArt: lumbiniImg, rightArt: pillarSanskarImg, caption: 'असीम मैत्री व मंगल भावना' },
  'punyanumodana-kshama': { leftArt: myanmarImg, rightArt: pillarDikshaImg, caption: 'विनम्र क्षमा वंदना' },
  'paticcasamuppada': { rightArt: bodhgayaImg, caption: 'बोधगया — प्रतीत्यसमुत्पाद बोध' },
  'mahamangala-sutta': { rightArt: shravastiImg, caption: 'जेतवन — ३८ उत्तम मंगल' },
  'dhajagga-sutta': { rightArt: pillarSurakshaImg, caption: 'अभय ध्वज — त्रिरत्न स्मरण' },
  'alavaka-sutta': { rightArt: pillarShikshaImg, caption: 'श्रद्धा व प्रज्ञा संवाद' },
  'karaniyametta-sutta': { rightArt: kushinagarImg, caption: 'ब्रह्मविहार — करणीय मेत्त सुत्तं' },
  'mahakassapatthera-bojjhanga': { rightArt: rajgirImg, caption: 'राजगीर — सप्त संबोज्झंग आरोग्य' },
  'dhammacakkappavattana-sutta': { rightArt: sarnathImg, caption: 'ऋषिपत्तन सारनाथ — प्रथम धर्मोपदेश' },
  'mora-paritta': { rightArt: pillarSurakshaImg, caption: 'प्रातः व सायं अभय रक्षण' },
  'chanda-paritta': { rightArt: myanmarImg, caption: 'करुणा व अभय प्रार्थना' },
  'suriya-paritta': { rightArt: sankisaImg, caption: 'आलोक व सत्य-बल सुरक्षा' },
  'mahajayamangala-gatha': { rightArt: pillarSanskarImg, caption: 'जयमंगल व भवतु सब्बमंगलं' },
  'punyanumodana-pali': { rightArt: sankisaImg, caption: 'सर्व-कल्याण पुण्यानुमोदन' },
  'triratna-kshama-vidhi': { rightArt: myanmarImg, caption: 'चित्त शुद्धि एवं क्षमा साधना' },
  'bhante-vandana-vidhi': { rightArt: sarnathImg, caption: 'भिक्षु संघ वंदना विधि' },
  'vande-vande-kavita': { rightArt: bodhgayaImg, caption: 'धम्मो हवे रक्खति धम्मचारी' },
};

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
 * Formats scripture text cleanly inside each A4 book leaf.
 */
function FormattedBookText({ text, className = '' }) {
  if (!text) return null;
  const blocks = text.split(/\n\n+/);

  return (
    <div className={`book-passage-flow ${className}`.trim()}>
      {blocks.map((block, bIdx) => {
        const lines = block.split('\n').map((l) => l.trimEnd());
        if (lines.length === 1 && isBenedictionLine(lines[0])) {
          return (
            <p key={bIdx} className="book-benediction-line">
              {lines[0]}
            </p>
          );
        }

        if (lines.length === 1 && isSectionSubheading(lines[0])) {
          return (
            <h4 key={bIdx} className="book-subheading-line">
              {lines[0].replace(/\s*:-\s*$/, '')}
            </h4>
          );
        }

        const firstIsHeading = lines.length > 1 && isSectionSubheading(lines[0]);
        const lastIsBenediction = lines.length > 1 && isBenedictionLine(lines[lines.length - 1]);
        const bodyLines = lines.slice(firstIsHeading ? 1 : 0, lastIsBenediction ? -1 : undefined);

        return (
          <div key={bIdx} className="book-stanza-block">
            {firstIsHeading && (
              <h4 className="book-subheading-line">
                {lines[0].replace(/\s*:-\s*$/, '')}
              </h4>
            )}
            {bodyLines.length > 0 && (
              <p className="book-stanza-lines">
                {bodyLines.join('\n')}
              </p>
            )}
            {lastIsBenediction && (
              <p className="book-benediction-line">
                {lines[lines.length - 1]}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

/**
 * Splits pure-Hindi long devotionals evenly across Left and Right A4 pages.
 */
function splitHindiBalanced(text) {
  if (!text) return { left: '', right: '' };
  const blocks = text.split(/\n\n+/);
  if (blocks.length <= 2) return { left: text, right: '' };
  const mid = Math.ceil(blocks.length / 2);
  return {
    left: blocks.slice(0, mid).join('\n\n'),
    right: blocks.slice(mid).join('\n\n'),
  };
}

export function DailyVandanaSection() {
  // Build complete 30-spread interactive book structure:
  // 0: Cover | 1: Trust Preface & Ch 01 | 2: Clickable Book TOC | 3..28: Ch 02..27 | 29: Back Cover
  const spreads = useMemo(() => {
    const chIntro = PARITRANA_CHAPTERS[0];
    const remainingChapters = PARITRANA_CHAPTERS.slice(1);
    return [
      { id: 'cover', type: 'cover', label: 'पुस्तक आवरण (Cover)' },
      { id: 'preface', type: 'preface', chapter: chIntro, label: `०१. ${chIntro.title}` },
      { id: 'index', type: 'index', label: 'पुस्तक अनुक्रमणिका (27 अध्याय)' },
      ...remainingChapters.map((ch) => ({
        id: `chapter-${ch.id}`,
        type: 'chapter',
        chapter: ch,
        label: `${ch.chapterNo}. ${ch.title}`,
      })),
      { id: 'back-cover', type: 'back-cover', label: 'समापन व ट्रस्ट आवरण' },
    ];
  }, []);

  const [spreadIndex, setSpreadIndex] = useState(0);
  const [textSize, setTextSize] = useState('md');
  const [copied, setCopied] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const bookStageRef = useRef(null);

  const currentSpread = spreads[spreadIndex] || spreads[0];
  const activeChapter = currentSpread.chapter || null;

  const goToSpread = (idx, scroll = true) => {
    const clamped = Math.max(0, Math.min(spreads.length - 1, idx));
    setSpreadIndex(clamped);
    if (scroll && bookStageRef.current) {
      const top = bookStageRef.current.getBoundingClientRect().top + window.pageYOffset - 88;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const handleJumpToChapter = (chapterId) => {
    const found = spreads.findIndex(
      (sp) => sp.chapter && sp.chapter.id === chapterId
    );
    if (found >= 0) goToSpread(found, true);
  };

  // Keyboard navigation when viewing open book spreads
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target.tagName === 'SELECT' || e.target.tagName === 'INPUT') return;
      if (e.key === 'ArrowRight' && spreadIndex < spreads.length - 1) {
        setSpreadIndex((s) => Math.min(spreads.length - 1, s + 1));
      } else if (e.key === 'ArrowLeft' && spreadIndex > 0) {
        setSpreadIndex((s) => Math.max(0, s - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [spreadIndex, spreads.length]);

  const handleCopy = () => {
    if (!activeChapter) return;
    const parts = [`${activeChapter.title} (${TRUST_INFO.nameHi} — ${PARITRANA_BOOK_META.title})`];
    if (activeChapter.pali) parts.push(`\n[${activeChapter.paliHeading || 'मूल पालि पाठ'}]\n${activeChapter.pali}`);
    if (activeChapter.hindi) parts.push(`\n[${activeChapter.hindiHeading || 'सरल हिंदी भावार्थ'}]\n${activeChapter.hindi}`);
    navigator.clipboard.writeText(parts.join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrintA4 = () => {
    window.print();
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

  const leftIndexList = PARITRANA_CHAPTERS.slice(0, 14);
  const rightIndexList = PARITRANA_CHAPTERS.slice(14);

  const renderChapterPages = (chapter, pageNumLeft, pageNumRight) => {
    const artInfo = CHAPTER_ARTWORK_MAP[chapter.id] || { rightArt: sarnathImg, caption: chapter.title };
    const isHindiOnly = !chapter.pali;
    const splitHindi = isHindiOnly ? splitHindiBalanced(chapter.hindi) : null;
    const showRightSplit = isHindiOnly && chapter.id !== 'triratna-kshama-vidhi';

    return (
      <>
        {/* LEFT A4 BOOK PAGE */}
        <div className="a4-book-page a4-page-left">
          <div className="a4-running-header">
            <span>{TRUST_INFO.shortName} • {PARITRANA_BOOK_META.title}</span>
            <span>{chapter.pageRef}</span>
          </div>

          <div className="a4-chapter-banner">
            <span className="a4-chapter-kicker">अध्याय {chapter.chapterNo} • {chapter.categoryLabel}</span>
            <h2 className="a4-chapter-title">{chapter.title}</h2>
            <p className="a4-chapter-sub">{chapter.subtitle}</p>
          </div>

          <div className="a4-page-body">
            {!isHindiOnly ? (
              <>
                <h3 className="a4-col-label">{chapter.paliHeading || 'मूल पालि पाठ'}</h3>
                <FormattedBookText text={chapter.pali} className="a4-pali-text" />
              </>
            ) : (
              <>
                <h3 className="a4-col-label">{chapter.hindiHeading || 'मूल पाठ'}</h3>
                <FormattedBookText
                  text={showRightSplit ? splitHindi.left : chapter.hindi}
                  className="a4-hindi-text"
                />
              </>
            )}

            {artInfo.leftArt && (
              <div className="a4-page-art-slot">
                <img src={artInfo.leftArt} alt={chapter.title} className="a4-inline-art" />
              </div>
            )}
          </div>

          <div className="a4-page-footer">
            <span>— {pageNumLeft} —</span>
          </div>
        </div>

        {/* CENTER BOOK SPINE */}
        <div className="a4-book-spine" aria-hidden="true"></div>

        {/* RIGHT A4 BOOK PAGE */}
        <div className="a4-book-page a4-page-right">
          <div className="a4-running-header">
            <span>{chapter.title}</span>
            <span>{PARITRANA_BOOK_META.subtitle}</span>
          </div>

          <div className="a4-page-body">
            {!isHindiOnly ? (
              <>
                <h3 className="a4-col-label">{chapter.hindiHeading || 'सरल हिंदी भावार्थ'}</h3>
                <FormattedBookText text={chapter.hindi} className="a4-hindi-text" />
              </>
            ) : showRightSplit ? (
              <>
                <h3 className="a4-col-label">{chapter.title} (क्रमशः)</h3>
                <FormattedBookText text={splitHindi.right} className="a4-hindi-text" />
              </>
            ) : (
              <>
                <h3 className="a4-col-label">साधना चिंतन व चित्त शुद्धि</h3>
                <p className="book-stanza-lines a4-hindi-text">
                  त्रिरत्न (बुद्ध, धम्म, संघ), माता-पिता, गुरुजन व सभी प्राणियों के प्रति जाने-अनजाने में हुई भूलों की विनम्र क्षमा याचना चित्त को निर्मल, शांत और हल्का बनाती है।
                </p>
                <p className="book-benediction-line">
                  “खमामि भन्ते — सबके प्रति मैत्री, क्षमा और करुणा हो!”
                </p>
              </>
            )}

            {artInfo.rightArt && (
              <div className="a4-page-art-slot a4-page-art-bottom">
                <img src={artInfo.rightArt} alt={artInfo.caption} className="a4-inline-art" />
                {artInfo.caption && (
                  <span className="a4-art-caption">{artInfo.caption}</span>
                )}
              </div>
            )}
          </div>

          <div className="a4-page-footer">
            <span>— {pageNumRight} —</span>
          </div>
        </div>
      </>
    );
  };

  return (
    <section id="vandana" className="vandana-book-section">
      <div className="container">
        {/* Clean Trust Book Header (No Box Clutter) */}
        <header className="vandana-book-top-head no-print">
          <span className="vandana-book-org-line">
            {TRUST_INFO.nameHi} ({TRUST_INFO.regNo}) • डिजिटल A4 सचित्र पुस्तक संस्करण
          </span>
          <h1 className="vandana-book-main-title">
            {PARITRANA_BOOK_META.title} — {PARITRANA_BOOK_META.subtitle}
          </h1>
        </header>

        {/* Quiet Top Book Reader Bar */}
        <div className="vandana-reader-toolbar no-print">
          <div className="vandana-toolbar-left">
            <button
              type="button"
              onClick={() => goToSpread(0, true)}
              className={`vandana-bar-tab ${spreadIndex === 0 ? 'active' : ''}`}
            >
              आवरण (Cover)
            </button>
            <button
              type="button"
              onClick={() => goToSpread(1, true)}
              className={`vandana-bar-tab ${spreadIndex === 1 ? 'active' : ''}`}
            >
              प्रस्तावना
            </button>
            <button
              type="button"
              onClick={() => goToSpread(2, true)}
              className={`vandana-bar-tab ${spreadIndex === 2 ? 'active' : ''}`}
            >
              अनुक्रमणिका (27)
            </button>

            <select
              value={activeChapter ? activeChapter.id : ''}
              onChange={(e) => {
                if (e.target.value) handleJumpToChapter(e.target.value);
              }}
              className="vandana-chapter-select"
              aria-label="सीधे अध्याय चुनें"
            >
              <option value="">सीधे अध्याय चुनें (01–27)...</option>
              {PARITRANA_CHAPTERS.map((ch) => (
                <option key={ch.id} value={ch.id}>
                  {ch.chapterNo}. {ch.title} ({ch.pageRef})
                </option>
              ))}
            </select>
          </div>

          <div className="vandana-toolbar-right">
            <div className="vandana-size-links" role="group" aria-label="अक्षर आकार">
              <button
                type="button"
                onClick={() => setTextSize('sm')}
                className={`vandana-size-link ${textSize === 'sm' ? 'active' : ''}`}
              >
                अ-
              </button>
              <button
                type="button"
                onClick={() => setTextSize('md')}
                className={`vandana-size-link ${textSize === 'md' ? 'active' : ''}`}
              >
                अ
              </button>
              <button
                type="button"
                onClick={() => setTextSize('lg')}
                className={`vandana-size-link ${textSize === 'lg' ? 'active' : ''}`}
              >
                अ+
              </button>
            </div>

            <button
              type="button"
              onClick={playChime}
              className={`vandana-tool-link ${isPlaying ? 'active' : ''}`}
            >
              {isPlaying ? <Volume2 size={15} /> : <VolumeX size={15} />}
              <span>{isPlaying ? 'ध्वनि...' : 'घंटी'}</span>
            </button>

            {activeChapter && (
              <button
                type="button"
                onClick={handleCopy}
                className="vandana-tool-link"
              >
                {copied ? <Check size={15} color="#059669" /> : <Copy size={15} />}
                <span>{copied ? 'कॉपी हुआ' : 'कॉपी'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={handlePrintA4}
              className="vandana-tool-link"
              title="A4 साइज में प्रिंट या PDF सेव करें"
            >
              <Printer size={15} />
              <span>A4 प्रिंट / PDF</span>
            </button>
          </div>
        </div>

        {/* =========================================================
            MAIN INTERACTIVE A4 BOOK STAGE
           ========================================================= */}
        <div ref={bookStageRef} className={`a4-book-stage vandana-scale-${textSize}`}>
          {/* VIEW A: CLOSED A4 TRUST HARDCOVER BOOK (OPENS ON CLICK) */}
          {currentSpread.type === 'cover' && (
            <div className="a4-closed-cover-wrap">
              <div
                className="a4-hardcover-sheet"
                onClick={() => goToSpread(1, true)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    goToSpread(1, true);
                  }
                }}
                aria-label="पुस्तक खोलें"
              >
                <CornerLotusOrnament position="top-left" />
                <CornerLotusOrnament position="top-right" />
                <CornerLotusOrnament position="bottom-left" />
                <CornerLotusOrnament position="bottom-right" />

                <div className="a4-cover-spine-crease" aria-hidden="true"></div>

                <div className="a4-cover-inner-frame">
                  {/* Top Trust Branding */}
                  <div className="a4-cover-trust-top">
                    <img src={logoHD} alt="RBJJT Logo" className="a4-cover-logo" />
                    <span className="a4-cover-trust-name">{TRUST_INFO.nameHi}</span>
                    <span className="a4-cover-trust-reg">{TRUST_INFO.regNo} • ऋषिपत्तन मार्ग, सारनाथ (वाराणसी)</span>
                  </div>

                  {/* Book Main Title */}
                  <div className="a4-cover-title-block">
                    <h2 className="a4-cover-book-title">{PARITRANA_BOOK_META.title}</h2>
                    <span className="a4-cover-book-sub">{PARITRANA_BOOK_META.subtitle}</span>
                  </div>

                  {/* Central Illustrated Crest */}
                  <div className="a4-cover-art-wrap">
                    <img
                      src={pillarSurakshaImg}
                      alt="अशोक धर्मचक्र सुरक्षा कवच"
                      className="a4-cover-center-img"
                    />
                  </div>

                  {/* Open CTA & Publisher Blessings */}
                  <div className="a4-cover-bottom-block">
                    <span className="a4-cover-motto">“ भवतु सब्ब मंगलम् ” — नित्य वंदना एवं परित्राण ग्रंथ</span>
                    <span className="a4-open-book-cta">
                      <BookOpen size={17} />
                      <span>पुस्तक खोलें (Open Book)</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* VIEW B: OPENED TWO-PAGE A4 BOOK SPREAD */}
          {currentSpread.type !== 'cover' && (
            <div key={currentSpread.id} className="a4-open-spread-shell">
              {/* Outer Side Turn Buttons (Desktop) */}
              <button
                type="button"
                onClick={() => goToSpread(spreadIndex - 1, true)}
                disabled={spreadIndex <= 0}
                className="a4-side-turn-btn a4-turn-prev no-print"
                aria-label="पिछला पन्ना"
                title="पिछला पन्ना"
              >
                <ChevronLeft size={22} />
              </button>

              <button
                type="button"
                onClick={() => goToSpread(spreadIndex + 1, true)}
                disabled={spreadIndex >= spreads.length - 1}
                className="a4-side-turn-btn a4-turn-next no-print"
                aria-label="अगला पन्ना"
                title="अगला पन्ना"
              >
                <ChevronRight size={22} />
              </button>

              <div className="a4-book-binding">
                <div className="a4-pages-spread">
                  {/* SPREAD 1: TRUST PREFACE (LEFT) + PARITRANA PARICHAY (RIGHT) */}
                  {currentSpread.type === 'preface' && (
                    <>
                      <div className="a4-book-page a4-page-left">
                        <BodhiBranchCanopy />
                        <div className="a4-running-header a4-running-under-canopy">
                          <span>{TRUST_INFO.nameHi}</span>
                          <span>प्रकाशन परिचय</span>
                        </div>

                        <div className="a4-preface-content">
                          <div className="a4-preface-founder-row">
                            <img
                              src={founderCutout}
                              alt="पूज्यनीय भिक्खु बुद्ध ज्योति जी"
                              className="a4-preface-founder-img"
                            />
                            <div>
                              <span className="a4-chapter-kicker">संस्थापक एवं मुख्य संरक्षक</span>
                              <h2 className="a4-preface-name">पूज्यनीय भिक्खु बुद्ध ज्योति जी</h2>
                              <span className="a4-preface-org">ऋषिपत्तन, सारनाथ • वाराणसी</span>
                            </div>
                          </div>

                          <span className="a4-hairline-rule" aria-hidden="true"></span>

                          <h3 className="a4-preface-heading">ट्रस्ट की ओर से मंगल संदेश</h3>
                          <p className="a4-preface-para">
                            परम कारुणिक तथागत सम्यक् सम्बुद्ध के शील, समाधि और प्रज्ञा रूपी सद्धर्म का जन-जन तक प्रसार करने हेतु <strong>{TRUST_INFO.nameHi} ({TRUST_INFO.regNo})</strong> द्वारा यह पावन डिजिटल परित्राण पुस्तिका <strong>“{PARITRANA_BOOK_META.title}”</strong> समर्पित है।
                          </p>
                          <p className="a4-preface-para">
                            प्रातः एवं सायं परिवार सहित श्रद्धा, शांत चित्त और मैत्री भावना से इन पावन परित्राण सूत्रों का पाठ करने से मन से भय, चिंता व क्लेश दूर होते हैं तथा जीवन में सुख, शांति व सद्भाव का उदय होता है।
                          </p>

                          <div className="a4-page-art-slot">
                            <img src={sarnathImg} alt="सारनाथ धमेख स्तूप" className="a4-inline-art" />
                            <span className="a4-art-caption">पावन ऋषिपत्तन, सारनाथ — प्रथम धर्मोपदेश स्थली</span>
                          </div>
                        </div>

                        <div className="a4-page-footer">
                          <span>— ०१ —</span>
                        </div>
                      </div>

                      <div className="a4-book-spine" aria-hidden="true"></div>

                      <div className="a4-book-page a4-page-right">
                        <div className="a4-running-header">
                          <span>{currentSpread.chapter.title}</span>
                          <span>{currentSpread.chapter.pageRef}</span>
                        </div>

                        <div className="a4-chapter-banner">
                          <span className="a4-chapter-kicker">अध्याय ०१ • प्रस्तावना</span>
                          <h2 className="a4-chapter-title">{currentSpread.chapter.title}</h2>
                        </div>

                        <div className="a4-page-body">
                          <FormattedBookText text={currentSpread.chapter.hindi} className="a4-hindi-text" />
                          <div className="a4-page-art-slot a4-page-art-bottom">
                            <img src={pillarShikshaImg} alt="ज्ञान प्रज्ञा दीप" className="a4-inline-art" />
                          </div>
                        </div>

                        <div className="a4-page-footer">
                          <span>— ०२ —</span>
                        </div>
                      </div>
                    </>
                  )}

                  {/* SPREAD 2: PRINTED BOOK STYLE INDEX (27 CLICKABLE CHAPTERS) */}
                  {currentSpread.type === 'index' && (
                    <>
                      <div className="a4-book-page a4-page-left">
                        <div className="a4-running-header">
                          <span>{PARITRANA_BOOK_META.title}</span>
                          <span>अनुक्रमणिका (भाग १)</span>
                        </div>

                        <div className="a4-chapter-banner">
                          <span className="a4-chapter-kicker">पुस्तक विषय-सूची • पृष्ठ 1–20</span>
                          <h2 className="a4-chapter-title">परित्राण अनुक्रमणिका</h2>
                          <p className="a4-chapter-sub">किसी भी अध्याय पर क्लिक करके सीधे उस पन्ने को खोलें</p>
                        </div>

                        <ul className="a4-index-list">
                          {leftIndexList.map((ch) => (
                            <li key={ch.id}>
                              <button
                                type="button"
                                onClick={() => handleJumpToChapter(ch.id)}
                                className="a4-index-row-btn"
                              >
                                <span className="a4-index-name">{ch.chapterNo}. {ch.title}</span>
                                <span className="a4-index-dots" aria-hidden="true"></span>
                                <span className="a4-index-pg">{ch.pageRef}</span>
                              </button>
                            </li>
                          ))}
                        </ul>

                        <div className="a4-page-art-slot">
                          <img src={pillarDikshaImg} alt="धम्म चक्र वंदना" className="a4-inline-art a4-inline-art-sm" />
                        </div>

                        <div className="a4-page-footer">
                          <span>— ०३ —</span>
                        </div>
                      </div>

                      <div className="a4-book-spine" aria-hidden="true"></div>

                      <div className="a4-book-page a4-page-right">
                        <div className="a4-running-header">
                          <span>अनुक्रमणिका (भाग २)</span>
                          <span>{TRUST_INFO.shortName}</span>
                        </div>

                        <div className="a4-chapter-banner">
                          <span className="a4-chapter-kicker">महापरित्राण सुत्त, मंगल व विधि • पृष्ठ 22–43</span>
                          <h2 className="a4-chapter-title">सुत्त एवं समापन पाठ</h2>
                        </div>

                        <ul className="a4-index-list">
                          {rightIndexList.map((ch) => (
                            <li key={ch.id}>
                              <button
                                type="button"
                                onClick={() => handleJumpToChapter(ch.id)}
                                className="a4-index-row-btn"
                              >
                                <span className="a4-index-name">{ch.chapterNo}. {ch.title}</span>
                                <span className="a4-index-dots" aria-hidden="true"></span>
                                <span className="a4-index-pg">{ch.pageRef}</span>
                              </button>
                            </li>
                          ))}
                        </ul>

                        <div className="a4-page-art-slot a4-page-art-bottom">
                          <img src={bodhgayaImg} alt="पावन बोधिवृक्ष" className="a4-inline-art" />
                          <span className="a4-art-caption">सम्बोधि बोधिवृक्ष — बोधगया</span>
                        </div>

                        <div className="a4-page-footer">
                          <span>— ०४ —</span>
                        </div>
                      </div>
                    </>
                  )}

                  {/* SPREADS 3..28: CHAPTERS 02..27 WITH MATCHING ILLUSTRATIONS */}
                  {currentSpread.type === 'chapter' && currentSpread.chapter && (
                    renderChapterPages(
                      currentSpread.chapter,
                      String(spreadIndex * 2 - 1).padStart(2, '0'),
                      String(spreadIndex * 2).padStart(2, '0')
                    )
                  )}

                  {/* SPREAD 29: CLOSING BLESSING & TRUST BACK COVER */}
                  {currentSpread.type === 'back-cover' && (
                    <>
                      <div className="a4-book-page a4-page-left">
                        <div className="a4-running-header">
                          <span>पुण्यानुमोदन व मंगल कामना</span>
                          <span>{TRUST_INFO.shortName}</span>
                        </div>

                        <div className="a4-preface-content">
                          <span className="a4-chapter-kicker">परित्राण समापन</span>
                          <h2 className="a4-chapter-title">सब्ब-कल्याण पुण्य संकल्प</h2>
                          <span className="a4-hairline-rule" aria-hidden="true"></span>

                          <p className="a4-preface-para">
                            इस पावन महापरित्राण सूत्रपाठ के अध्ययन, श्रवण व पठन से संचित होने वाला समस्त कुशल पुण्य हमारे माता-पिता, गुरुजन, भिक्षु संघ, उपासक-उपासिकाओं तथा समस्त लोक के प्राणियों के सुख, शांति और दुःख-मुक्ति हेतु समर्पित हो।
                          </p>
                          <p className="book-benediction-line">
                            साधु ! साधु !! साधु !!!
                            <br />
                            भवतु सब्ब मंगलम् !
                          </p>

                          <div className="a4-page-art-slot a4-page-art-bottom">
                            <img src={pillarSanskarImg} alt="पावन कमल व मंगल माला" className="a4-inline-art" />
                          </div>
                        </div>

                        <div className="a4-page-footer">
                          <span>— समापन —</span>
                        </div>
                      </div>

                      <div className="a4-book-spine" aria-hidden="true"></div>

                      <div className="a4-book-page a4-page-right a4-back-cover-page">
                        <CornerLotusOrnament position="bottom-left" />
                        <CornerLotusOrnament position="bottom-right" />

                        <div className="a4-back-cover-inner">
                          <img src={logoHD} alt="RBJJT Emblem" className="a4-cover-logo" />
                          <h2 className="a4-back-quote-pali">{PARITRANA_BOOK_META.closingQuotePali}</h2>
                          <p className="a4-back-quote-hindi">{PARITRANA_BOOK_META.closingQuoteHindi}</p>

                          <img src={pillarSurakshaImg} alt="अशोक धर्मचक्र" className="a4-inline-art a4-inline-art-sm" />

                          <div className="a4-back-org-meta">
                            <strong>{TRUST_INFO.nameHi}</strong>
                            <span>{TRUST_INFO.regNo}</span>
                            <span>{TRUST_INFO.headquarters}</span>
                            <span>संपर्क: {TRUST_INFO.phone} • {TRUST_INFO.email}</span>
                          </div>

                          <button
                            type="button"
                            onClick={() => goToSpread(0, true)}
                            className="a4-close-book-btn no-print"
                          >
                            <RotateCcw size={15} />
                            <span>पुनः मुख्य आवरण पर जाएं</span>
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Bottom Sequential Book Page Flip Controls */}
          <div className="a4-bottom-pager no-print">
            <button
              type="button"
              onClick={() => goToSpread(spreadIndex - 1, true)}
              disabled={spreadIndex <= 0}
              className="btn btn-outline btn-sm"
            >
              <ChevronLeft size={16} />
              <span>पिछला पन्ना</span>
            </button>

            <span className="a4-pager-status">
              {currentSpread.label} • ({spreadIndex + 1} / {spreads.length})
            </span>

            <button
              type="button"
              onClick={() => goToSpread(spreadIndex + 1, true)}
              disabled={spreadIndex >= spreads.length - 1}
              className="btn btn-gold btn-sm"
            >
              <span>{spreadIndex === 0 ? 'पुस्तक खोलें' : 'अगला पन्ना'}</span>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
