import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  ChevronLeft, ChevronRight, BookOpen, RotateCcw, Search, X, ShieldAlert
} from 'lucide-react';
import {
  PARITRANA_BOOK_META,
  PARITRANA_CATEGORIES,
  PARITRANA_CHAPTERS
} from '../data/paritranaBookData';
import { TRUST_INFO } from '../data/trustData';
import { CornerLotusOrnament } from './CornerLotusOrnament';

import logoHD from '../assets/rbjjt-logo-hd.jpg';
import bookCoverCrestArt from '../assets/book/book-cover-crest.png';
import bookDhyanaArt from '../assets/book/book-dhyana-buddha.png';
import bookTipitakaArt from '../assets/book/book-tipitaka-manuscript.png';
import bookPujaArt from '../assets/book/book-puja-lamp.png';
import bookSanghaArt from '../assets/book/book-sangha-bowl.png';
import bookMettaArt from '../assets/book/book-metta-forest.png';
import bookStupaArt from '../assets/book/book-stupa-moon-sun.png';

const BOOK_ARTWORK_PAIRS = {
  cover: {
    left: { src: bookDhyanaArt, caption: 'तथागत बुद्ध — बोधि मण्डल', isSoft: false },
    right: { src: bookCoverCrestArt, caption: 'धर्मचक्र • शील, समाधि व प्रज्ञा', isSoft: false },
  },
  buddha: {
    left: { src: bookTipitakaArt, caption: 'त्रिपिटक एवं सद्धर्म पाण्डुलिपि', isSoft: false },
    right: { src: bookDhyanaArt, caption: 'तथागत बुद्ध — ध्यान व बोधि आलोक', isSoft: false },
  },
  tipitaka: {
    left: { src: bookStupaArt, caption: 'पावन बौद्ध स्तूप व धर्मचक्र आलोक', isSoft: false },
    right: { src: bookTipitakaArt, caption: 'त्रिपिटक एवं सद्धर्म पाण्डुलिपि', isSoft: false },
  },
  puja: {
    left: { src: bookCoverCrestArt, caption: 'अशोक धर्मचक्र व कमल वन्दना', isSoft: false },
    right: { src: bookPujaArt, caption: 'श्रद्धा प्रदीप, सुगन्ध व पुष्प पूजा', isSoft: false },
  },
  sangha: {
    left: { src: bookDhyanaArt, caption: 'तथागत बुद्ध एवं आर्य संघ आलोक', isSoft: false },
    right: { src: bookSanghaArt, caption: 'आर्य महासंघ — भिक्षापात्र व चीवर', isSoft: false },
  },
  metta: {
    left: { src: bookSanghaArt, caption: 'शील, त्याग व मैत्री आचरण', isSoft: false },
    right: { src: bookMettaArt, caption: 'अहिंसा व सर्वजीव मैत्री उपवन', isSoft: true },
  },
  stupa: {
    left: { src: bookPujaArt, caption: 'मंगल प्रदीप व कमल अर्पण', isSoft: false },
    right: { src: bookStupaArt, caption: 'धम्म स्तूप, सूर्य व चन्द्र अभय रक्षण', isSoft: false },
  },
};

const SUBHEADING_LINES = new Set([
  'सरणागमन',
  'पञ्चसील',
  'पञ्चसील शिक्षापद',
  'त्रिशरण भावार्थ',
  'पञ्चसील हिन्दी अनुवाद',
  'पुप्फ-पूजा',
  'धूप-पूजा',
  'सुगन्धि-पूजा',
  'पदीप-पूजा',
  'चेतिय-वन्दना',
  'महाबोधि-पूजा',
  'आहार-पूजा',
  'गिलान-पच्चय-पूजा',
  '१. वन्दना',
  '२. खमा-याचना',
  '१. वन्दन',
  '२. क्षमा याचना',
  '४०. मङ्गल-आसिंसना',
  '४१. पुञ्जानुमोदनं',
  'क्षमा वन्दना —',
  'अभ्यास गाथाएँ —',
  '४०. मंगल-आशीष :',
  '४१. पुण्य-अनुमोदन :',
]);

function isBenedictionLine(line) {
  const trimmed = line.trim();
  return (
    trimmed.startsWith('साधु ! साधु') ||
    trimmed.startsWith('एतेन सच्चेन सुवत्थि') ||
    trimmed.startsWith('‘एतेन सच्चेन सुवत्थि') ||
    trimmed.startsWith('इस सत्य') ||
    trimmed.startsWith('नमो तस्स भगवतो') ||
    trimmed.startsWith('॥ नमो तस्स भगवतो') ||
    trimmed.startsWith('सब्बे सत्ता भवन्तु सुखितत्ता') ||
    trimmed === '❖  ❖  ❖' ||
    trimmed === '❖ ❖ ❖' ||
    trimmed.includes('धम्मो हवे रक्खति धम्मचारी')
  );
}

function isSectionSubheading(line) {
  const trimmed = line.trim();
  return (
    SUBHEADING_LINES.has(trimmed) ||
    (trimmed.startsWith('• ') && trimmed.endsWith(':-')) ||
    (/^[\d०-९]+\.\s/.test(trimmed) && trimmed.length < 48 && !trimmed.includes('।'))
  );
}

function isPhoneticSyllableLine(line) {
  return /^\S{1,4}(\s+।\s+\S{1,4})+/u.test(line.trim());
}

/**
 * Strips leading speaker/number prefixes when checking meaningful clause length
 * so labels like "१३. आहार-पूजा : भन्ते!" never split after two words.
 */
function meaningfulClauseLength(text) {
  const withoutLabel = text.replace(/^([^:\n]{1,42}:\s*)/, '').trim();
  return withoutLabel.replace(/\s+/g, '').length;
}

/**
 * Splits a single paragraph/verse line ONLY at true closing verse numbers (`॥१॥`)
 * or completed sentence-ending dandas (`।`, `!`, `?`) OUTSIDE parentheses,
 * while NEVER splitting leading `॥`, phonetic syllable lines (`न । मो ।`),
 * or parenthetical source citations like `(खु.पा. 5.4-5)`.
 */
function splitRealSentenceBreaks(line) {
  const trimmed = line.trim();
  if (!trimmed) return [];
  if (isPhoneticSyllableLine(trimmed)) return [trimmed];

  const segments = [];
  let buf = '';
  let parenDepth = 0;

  let i = 0;
  while (i < trimmed.length) {
    const ch = trimmed[i];
    if (ch === '(') parenDepth++;
    else if (ch === ')') parenDepth = Math.max(0, parenDepth - 1);

    // 1. Closing double-danda + optional stanza number (॥, ॥१॥, ॥१२–१३॥, ॥”ति)
    //    NEVER split an OPENING ॥ at start of buffer (e.g. "॥ नमो तस्स...")
    if (ch === '।' && trimmed[i + 1] === '।' || ch === '॥') {
      const restSlice = trimmed.slice(i);
      const dblMatch = restSlice.match(/^(?:॥|।।)(?:[\d०-९–—]+(?:॥|।।))?(?:[”’'"ति]{1,3})?/u);
      const token = dblMatch ? dblMatch[0] : ch;
      buf += token;
      i += token.length;

      const isLeadingOpening = meaningfulClauseLength(buf) <= token.length + 1;
      const afterRaw = trimmed.slice(i);
      const afterTrim = afterRaw.trim();
      const onlyShortTag = /^\([\d०-९]+\s*बार\)[.!?।॥]*$/u.test(afterTrim) || /^—[^\n]+$/.test(afterTrim);

      if (!isLeadingOpening && parenDepth === 0 && afterTrim.length > 0 && !onlyShortTag) {
        segments.push(buf.trim());
        buf = '';
        while (i < trimmed.length && /\s/.test(trimmed[i])) i++;
      }
      continue;
    }

    // 2. Single sentence-ending punctuation (।, !, ?) outside parentheses
    if (parenDepth === 0 && (ch === '।' || ch === '!' || ch === '?')) {
      const endMatch = trimmed.slice(i).match(/^[।!?]+[”’'"]*/u);
      const punct = endMatch ? endMatch[0] : ch;
      buf += punct;
      i += punct.length;

      const afterRaw = trimmed.slice(i);
      const afterTrim = afterRaw.trim();
      const clauseLen = meaningfulClauseLength(buf);
      const onlyTrailingTag =
        !afterTrim ||
        /^[.\s…]+$/.test(afterTrim) ||
        /^\([\d०-९]+\s*बार\)[.!?।॥]*$/u.test(afterTrim);

      const minLen = ch === '।' ? 11 : 18;
      if (
        afterTrim.length > 0 &&
        !onlyTrailingTag &&
        !/^[।॥,.;:!?)—–-]/.test(afterTrim) &&
        clauseLen >= minLen
      ) {
        segments.push(buf.trim());
        buf = '';
        while (i < trimmed.length && /\s/.test(trimmed[i])) i++;
      }
      continue;
    }

    buf += ch;
    i++;
  }

  if (buf.trim()) segments.push(buf.trim());
  return segments;
}

/**
 * Splits unusually long lines ONLY outside parentheses `( ... )` and ONLY when both
 * resulting halves are balanced, substantive clauses (preventing 2-word orphan breaks).
 */
function splitLongClauseSafely(segment, maxSingleLen, minSideLen, delimiters) {
  const clean = segment.trim();
  if (!clean) return [];
  if (clean.length <= maxSingleLen) return [clean];

  const parenIntervals = [];
  let depth = 0;
  let openStart = -1;
  for (let i = 0; i < clean.length; i++) {
    if (clean[i] === '(') {
      if (depth === 0) openStart = i;
      depth++;
    } else if (clean[i] === ')') {
      depth = Math.max(0, depth - 1);
      if (depth === 0 && openStart !== -1) {
        parenIntervals.push([openStart, i]);
        openStart = -1;
      }
    }
  }
  const insideParen = (pos) => parenIntervals.some(([s, e]) => pos > s && pos < e);

  const mid = Math.floor(clean.length / 2);
  let bestSplit = -1;
  let bestDist = Infinity;

  for (const delim of delimiters) {
    let idx = clean.indexOf(delim);
    while (idx !== -1) {
      if (!insideParen(idx)) {
        const cutAt = idx + delim.length;
        const leftPart = clean.slice(0, cutAt).trim();
        const rightPart = clean.slice(cutAt).trim();
        if (
          meaningfulClauseLength(leftPart) >= minSideLen &&
          rightPart.replace(/\s+/g, '').length >= minSideLen
        ) {
          const dist = Math.abs(cutAt - mid);
          if (dist < bestDist) {
            bestDist = dist;
            bestSplit = cutAt;
          }
        }
      }
      idx = clean.indexOf(delim, idx + 1);
    }
    if (bestSplit !== -1) break;
  }

  if (bestSplit === -1) return [clean];
  return [
    ...splitLongClauseSafely(clean.slice(0, bestSplit), maxSingleLen, minSideLen, delimiters),
    ...splitLongClauseSafely(clean.slice(bestSplit), maxSingleLen, minSideLen, delimiters),
  ];
}

/**
 * Formats scripture blocks cleanly line-by-line centered without orphan words or split syllables.
 */
function formatCenteredBookLines(lines, isPali) {
  const expanded = [];

  lines.forEach((rawLine) => {
    const trimmed = rawLine.trim();
    if (!trimmed) return;

    if (isPhoneticSyllableLine(trimmed) || /^[अ-हळअं\s—]+$/.test(trimmed)) {
      expanded.push(trimmed);
      return;
    }

    const sentenceChunks = splitRealSentenceBreaks(trimmed);

    sentenceChunks.forEach((chunk) => {
      const seg = chunk.trim();
      if (!seg) return;

      if (isPali) {
        const subLines = splitLongClauseSafely(seg, 60, 20, [', ', ' — ', '; ', ' - ']);
        expanded.push(...subLines);
      } else {
        const subLines = splitLongClauseSafely(seg, 96, 26, [' — ', '; ']);
        expanded.push(...subLines);
      }
    });
  });

  return expanded;
}

/**
 * Renders Pali Varnamala & Syllable Pronunciation blocks as cleanly aligned centered cards
 * so consonants, vargas, and phonetic breakdowns never look scattered or jagged.
 */
function renderSpecialPhoneticBlock(lines, bIdx) {
  // 1. Vowels block: "स्वर —\nअ आ इ ई उ ऊ ए ओ"
  if (lines[0] === 'स्वर —' && lines.length >= 2) {
    const vowels = lines[1].trim().split(/\s+/);
    return (
      <div key={bIdx} className="book-varnamala-card">
        <h4 className="book-subheading-line">स्वर (Vowels)</h4>
        <div className="book-vowel-row">
          {vowels.map((v, vi) => (
            <span key={vi} className="book-letter-cell">{v}</span>
          ))}
        </div>
      </div>
    );
  }

  // 2. Consonants grid: "व्यंजन —\nक ख ग घ ङ — कण्ठ्य..."
  if (lines[0] === 'व्यंजन —' && lines.length >= 2) {
    const vargaRows = [];
    const extraRows = [];
    lines.slice(1).forEach((ln) => {
      if (ln.includes('—')) {
        const [lettersPart, placePart] = ln.split('—').map((s) => s.trim());
        vargaRows.push({ letters: lettersPart.split(/\s+/), place: placePart });
      } else {
        extraRows.push(ln.trim().split(/\s+/));
      }
    });

    return (
      <div key={bIdx} className="book-varnamala-card">
        <h4 className="book-subheading-line">व्यंजन (Consonants)</h4>
        <div className="book-varga-grid">
          {vargaRows.map((row, ri) => (
            <div key={ri} className="book-varga-row">
              <span className="book-varga-letters">
                {row.letters.map((ch, ci) => (
                  <span key={ci} className="book-letter-cell">{ch}</span>
                ))}
              </span>
              <span className="book-varga-dash">—</span>
              <span className="book-varga-place">{row.place}</span>
            </div>
          ))}
          {extraRows.length > 0 && (
            <div className="book-extra-consonants">
              {extraRows.map((rowLetters, eri) => (
                <div key={eri} className="book-vowel-row">
                  {rowLetters.map((ch, ci) => (
                    <span key={ci} className="book-letter-cell">{ch}</span>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // 3. Phonetic syllable pronunciation guide: "नमो तस्स..." + "न । मो ।..."
  const hasSyllableRows = lines.some((l) => isPhoneticSyllableLine(l));
  if (hasSyllableRows) {
    const heading = !isPhoneticSyllableLine(lines[0]) ? lines[0] : null;
    const sylLines = lines.slice(heading ? 1 : 0);
    return (
      <div key={bIdx} className="book-phonetic-block">
        {heading && <h4 className="book-subheading-line">{heading}</h4>}
        <div className="book-phonetic-card">
          {sylLines.map((rowText, rIdx) => (
            <span key={rIdx} className="book-phonetic-row">
              {rowText}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return null;
}

/**
 * Renders scripture blocks uniformly centered line-by-line inside protected A4 leaves.
 */
function FormattedBookText({ text, className = '', isPali = false }) {
  if (!text) return null;
  const blocks = text.split(/\n\n+/);

  return (
    <div className={`book-passage-flow ${className}`.trim()}>
      {blocks.map((block, bIdx) => {
        const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
        if (lines.length === 0) return null;

        const specialBlock = renderSpecialPhoneticBlock(lines, bIdx);
        if (specialBlock) return specialBlock;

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
        const formattedLines = formatCenteredBookLines(bodyLines, isPali);

        return (
          <div key={bIdx} className="book-stanza-block">
            {firstIsHeading && (
              <h4 className="book-subheading-line">
                {lines[0].replace(/\s*:-\s*$/, '')}
              </h4>
            )}
            {formattedLines.length > 0 && (
              <div className="book-stanza-lines-stack">
                {formattedLines.map((lineText, lIdx) => (
                  <span key={lIdx} className="book-centered-line">
                    {lineText}
                  </span>
                ))}
              </div>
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

function matchesChapterQuery(chapter, query) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const haystack = [
    chapter.chapterNo,
    chapter.title,
    chapter.romanTitle,
    chapter.subtitle,
    chapter.categoryLabel,
    chapter.searchKeywords || '',
  ]
    .join(' ')
    .toLowerCase();
  return q.split(/\s+/).every((word) => haystack.includes(word));
}

export function DailyVandanaSection() {
  const spreads = useMemo(() => {
    const items = [
      { id: 'cover', type: 'cover', label: 'पुस्तक आवरण (Cover)' },
      { id: 'preface', type: 'preface', label: 'मङ्गलाचरणं एवं ट्रस्ट प्राक्कथन' },
      { id: 'index', type: 'index', label: `पुस्तक अनुक्रमणिका (${PARITRANA_CHAPTERS.length} अध्याय)` },
    ];

    PARITRANA_CHAPTERS.forEach((ch) => {
      const chSpreads = ch.spreads && ch.spreads.length > 0 ? ch.spreads : [{}];
      chSpreads.forEach((sp, spIdx) => {
        const partTag = chSpreads.length > 1 ? ` (${spIdx + 1}/${chSpreads.length})` : '';
        items.push({
          id: `chapter-${ch.id}-p${spIdx + 1}`,
          type: 'chapter',
          chapter: ch,
          spreadData: sp,
          spreadPartIndex: spIdx,
          spreadTotalParts: chSpreads.length,
          label: `${ch.chapterNo}. ${ch.title}${partTag}`,
        });
      });
    });

    items.push({ id: 'back-cover', type: 'back-cover', label: 'पुण्यानुमोदन व समापन आवरण' });
    return items;
  }, []);

  const [spreadIndex, setSpreadIndex] = useState(0);
  const [indexCategory, setIndexCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [isShieldBlurred, setIsShieldBlurred] = useState(false);
  const [shieldNotice, setShieldNotice] = useState('');
  const bookStageRef = useRef(null);
  const searchWrapRef = useRef(null);

  const currentSpread = spreads[spreadIndex] || spreads[0];

  const toolbarSearchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return PARITRANA_CHAPTERS.filter((ch) => matchesChapterQuery(ch, searchQuery)).slice(0, 10);
  }, [searchQuery]);

  const filteredIndexChapters = useMemo(() => {
    return PARITRANA_CHAPTERS.filter((ch) => {
      const catMatch = indexCategory === 'all' || ch.category === indexCategory;
      const qMatch = matchesChapterQuery(ch, searchQuery);
      return catMatch && qMatch;
    });
  }, [indexCategory, searchQuery]);

  const halfIdx = Math.ceil(filteredIndexChapters.length / 2);
  const leftIndexList = filteredIndexChapters.slice(0, halfIdx);
  const rightIndexList = filteredIndexChapters.slice(halfIdx);

  const goToSpread = (idx, scroll = true) => {
    const clamped = Math.max(0, Math.min(spreads.length - 1, idx));
    setSpreadIndex(clamped);
    setSearchFocused(false);
    setIsShieldBlurred(false);
    if (scroll && bookStageRef.current) {
      const top = bookStageRef.current.getBoundingClientRect().top + window.pageYOffset - 88;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const handleJumpToChapter = (chapterId) => {
    const found = spreads.findIndex(
      (sp) => sp.chapter && sp.chapter.id === chapterId && sp.spreadPartIndex === 0
    );
    if (found >= 0) {
      goToSpread(found, true);
      setSearchFocused(false);
    }
  };

  useEffect(() => {
    const onDocClick = (e) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  // Book Content Protection Loop: Block copy/save/print/devtools/Win-key & blur on focus loss
  useEffect(() => {
    let shieldTimer = null;

    const triggerShield = (msg, autoClearMs = 0) => {
      if (shieldTimer) clearTimeout(shieldTimer);
      setShieldNotice(msg);
      setIsShieldBlurred(true);
      if (autoClearMs > 0) {
        shieldTimer = setTimeout(() => {
          setIsShieldBlurred(false);
          setShieldNotice('');
        }, autoClearMs);
      }
    };

    const onKeyDown = (e) => {
      if (e.target.tagName !== 'INPUT') {
        if (e.key === 'ArrowRight' && spreadIndex < spreads.length - 1) {
          setSpreadIndex((s) => Math.min(spreads.length - 1, s + 1));
          return;
        }
        if (e.key === 'ArrowLeft' && spreadIndex > 0) {
          setSpreadIndex((s) => Math.max(0, s - 1));
          return;
        }
      }

      const keyLower = (e.key || '').toLowerCase();
      const mod = e.ctrlKey || e.metaKey;

      if (
        e.key === 'PrintScreen' ||
        e.keyCode === 44 ||
        e.key === 'Meta' ||
        e.key === 'OS' ||
        e.key === 'F12' ||
        (mod && ['c', 'x', 'p', 's', 'u'].includes(keyLower)) ||
        ((e.ctrlKey || e.metaKey || e.shiftKey) && e.shiftKey && ['s', 'i', 'c', 'j'].includes(keyLower))
      ) {
        e.preventDefault();
        if (navigator.clipboard && (e.key === 'PrintScreen' || e.keyCode === 44)) {
          try {
            navigator.clipboard.writeText('राष्ट्रीय बौद्ध जन जागरण ट्रस्ट — यह डिजिटल पुस्तक केवल वेबसाइट पर पढ़ने हेतु सुरक्षित है।');
          } catch (_) {}
        }
        triggerShield('यह पवित्र डिजिटल ग्रन्थ केवल वेबसाइट पर ऑनलाइन पठन हेतु सुरक्षित है — कॉपी, प्रिंट व स्क्रीनशॉट निषिद्ध हैं।', 3500);
      }
    };

    const onKeyUp = (e) => {
      if (e.key === 'PrintScreen' || e.keyCode === 44 || e.key === 'Meta') {
        triggerShield('स्क्रीनशॉट सुरक्षा सक्रिय — यह पुस्तक केवल वेबसाइट पर पढ़ने हेतु है।', 3500);
      }
    };

    const onWindowBlur = () => {
      if (spreadIndex >= 1) {
        triggerShield('संरक्षित पठन मोड — स्क्रीन से बाहर जाने पर पुस्तक सुरक्षित रूप से धुंधली कर दी गई है।');
      }
    };

    const onWindowFocus = () => {
      setIsShieldBlurred(false);
      setShieldNotice('');
    };

    const onVisibilityChange = () => {
      if (document.hidden && spreadIndex >= 1) {
        triggerShield('संरक्षित पठन मोड सक्रिय — कृपया वेबसाइट पर वापस लौटें।');
      } else if (!document.hidden) {
        setIsShieldBlurred(false);
        setShieldNotice('');
      }
    };

    window.addEventListener('keydown', onKeyDown, true);
    window.addEventListener('keyup', onKeyUp, true);
    window.addEventListener('blur', onWindowBlur);
    window.addEventListener('focus', onWindowFocus);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      if (shieldTimer) clearTimeout(shieldTimer);
      window.removeEventListener('keydown', onKeyDown, true);
      window.removeEventListener('keyup', onKeyUp, true);
      window.removeEventListener('blur', onWindowBlur);
      window.removeEventListener('focus', onWindowFocus);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [spreadIndex, spreads.length]);

  const preventBookCopyAction = (e) => {
    e.preventDefault();
    return false;
  };

  const renderPageWatermark = () => (
    <div className="a4-page-watermark-layer" aria-hidden="true">
      <span>{PARITRANA_BOOK_META.trustName} • केवल वेबसाइट पर पठन हेतु</span>
      <span>{PARITRANA_BOOK_META.title} • कॉपी व स्क्रीनशॉट निषिद्ध</span>
      <span>{PARITRANA_BOOK_META.trustName} • {PARITRANA_BOOK_META.trustBadge}</span>
      <span>{PARITRANA_BOOK_META.title} • केवल वेबसाइट पर पठन हेतु</span>
      <span>{PARITRANA_BOOK_META.trustName} • कॉपी व स्क्रीनशॉट निषिद्ध</span>
    </div>
  );

  const renderChapterPages = (spread, pageNumLeft, pageNumRight) => {
    const { chapter, spreadData, spreadPartIndex, spreadTotalParts } = spread;
    const pair = BOOK_ARTWORK_PAIRS[chapter.artworkKey] || BOOK_ARTWORK_PAIRS.stupa;
    const isFirstPart = spreadPartIndex === 0;

    return (
      <>
        {/* LEFT A4 BOOK PAGE (Filled with Left Illustration in Open Whitespace) */}
        <div className="a4-book-page a4-page-left">
          {renderPageWatermark()}
          <div className="a4-running-header">
            <span>{PARITRANA_BOOK_META.trustName}</span>
            <span>{PARITRANA_BOOK_META.title}</span>
          </div>

          <div className="a4-chapter-banner">
            <span className="a4-chapter-kicker">
              अध्याय {chapter.chapterNo} • {chapter.categoryLabel}
              {spreadTotalParts > 1 ? ` • भाग ${spreadPartIndex + 1}/${spreadTotalParts}` : ''}
            </span>
            <h2 className="a4-chapter-title">{chapter.title}</h2>
            {chapter.romanTitle && (
              <span className="a4-chapter-roman">{chapter.romanTitle}</span>
            )}
            <p className="a4-chapter-sub">
              {isFirstPart ? chapter.subtitle : spreadData.spreadLabel}
            </p>
          </div>

          <div className="a4-page-body">
            <h3 className="a4-col-label">{spreadData.leftHeading || 'मूल पालि पाठ'}</h3>
            <FormattedBookText text={spreadData.leftText} className="a4-pali-text" isPali={true} />

            <div className="a4-page-art-slot a4-page-art-bottom">
              <img
                src={pair.left.src}
                alt={pair.left.caption}
                draggable={false}
                className={`a4-inline-art a4-inline-art-bal ${pair.left.isSoft ? 'a4-art-soft-blend' : ''}`}
              />
              <span className="a4-art-caption">{pair.left.caption}</span>
            </div>
          </div>

          <div className="a4-page-footer">
            <span>— {pageNumLeft} —</span>
          </div>
        </div>

        {/* CENTER BOOK SPINE */}
        <div className="a4-book-spine" aria-hidden="true"></div>

        {/* RIGHT A4 BOOK PAGE (Filled with Right Illustration in Open Whitespace) */}
        <div className="a4-book-page a4-page-right">
          {renderPageWatermark()}
          <div className="a4-running-header">
            <span>{chapter.romanTitle || chapter.title}</span>
            <span>{PARITRANA_BOOK_META.subtitle}</span>
          </div>

          <div className="a4-chapter-banner a4-chapter-banner-compact">
            <span className="a4-chapter-kicker">{spreadData.spreadLabel || chapter.categoryLabel}</span>
            <h3 className="a4-col-label a4-col-label-main">{spreadData.rightHeading || 'सरल हिन्दी अर्थ'}</h3>
          </div>

          <div className="a4-page-body">
            <FormattedBookText text={spreadData.rightText} className="a4-hindi-text" isPali={false} />

            <div className="a4-page-art-slot a4-page-art-bottom">
              <img
                src={pair.right.src}
                alt={pair.right.caption}
                draggable={false}
                className={`a4-inline-art a4-inline-art-bal ${pair.right.isSoft ? 'a4-art-soft-blend' : ''}`}
              />
              <span className="a4-art-caption">{pair.right.caption}</span>
            </div>
          </div>

          <div className="a4-page-footer">
            <span>— {pageNumRight} —</span>
          </div>
        </div>
      </>
    );
  };

  return (
    <section
      id="vandana"
      className="vandana-book-section vandana-protected-zone"
      onContextMenu={preventBookCopyAction}
      onCopy={preventBookCopyAction}
      onCut={preventBookCopyAction}
      onDragStart={preventBookCopyAction}
    >
      <div className="container">
        {/* Clean Centered Trust Book Title Header */}
        <header className="vandana-book-top-head no-print">
          <span className="vandana-book-org-line">
            {PARITRANA_BOOK_META.trustName} ({PARITRANA_BOOK_META.trustBadge})
          </span>
          <h1 className="vandana-book-main-title">
            {PARITRANA_BOOK_META.title} — {PARITRANA_BOOK_META.subtitle}
          </h1>
        </header>

        {/* Clean Spacious Navigation & Search Bar */}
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
              मङ्गलाचरणं व प्रस्तावना
            </button>
            <button
              type="button"
              onClick={() => goToSpread(2, true)}
              className={`vandana-bar-tab ${spreadIndex === 2 ? 'active' : ''}`}
            >
              अनुक्रमणिका ({PARITRANA_CHAPTERS.length})
            </button>
          </div>

          <div ref={searchWrapRef} className="vandana-search-wrap">
            <div className="vandana-search-box">
              <Search size={16} className="vandana-search-icon" />
              <input
                type="search"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchFocused(true);
                }}
                placeholder="खोजें / Search: Vandana, Mangala, Ratana..."
                className="vandana-search-input"
                aria-label="पालि या हिन्दी सूत्र खोजें"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="vandana-search-clear"
                  aria-label="खोज साफ़ करें"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            {searchFocused && searchQuery.trim() && (
              <div className="vandana-search-results" role="listbox">
                {toolbarSearchResults.length > 0 ? (
                  toolbarSearchResults.map((ch) => (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => handleJumpToChapter(ch.id)}
                      className="vandana-search-result-btn"
                    >
                      <span className="vandana-search-res-hi">{ch.chapterNo}. {ch.title}</span>
                      <span className="vandana-search-res-en">{ch.romanTitle}</span>
                    </button>
                  ))
                ) : (
                  <div className="vandana-search-empty">
                    कोई मिलान नहीं मिला — “Vandana”, “Mangala”, “Ratana”, “Metta”, “Panchsheel” खोजें
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Print-blocked message */}
        <div className="vandana-print-blocked-msg" aria-live="polite">
          <h2>{PARITRANA_BOOK_META.trustName}</h2>
          <p>
            यह पवित्र डिजिटल पुस्तक <strong>“{PARITRANA_BOOK_META.title}”</strong> केवल वेबसाइट पर ऑनलाइन पठन हेतु सुरक्षित है। इसे प्रिंट करना, PDF सेव करना या कॉपी करना निषिद्ध है।
          </p>
        </div>

        {/* =========================================================
            PROTECTED A4 BOOK STAGE (Read-Only Web Viewing)
           ========================================================= */}
        <div
          ref={bookStageRef}
          className={`a4-book-stage ${isShieldBlurred ? 'a4-book-shield-active' : ''}`}
          onContextMenu={preventBookCopyAction}
        >
          {isShieldBlurred && (
            <div
              className="a4-privacy-shield-overlay no-print"
              onClick={() => {
                setIsShieldBlurred(false);
                setShieldNotice('');
              }}
              role="alert"
            >
              <ShieldAlert size={36} />
              <h3>सुरक्षित डिजिटल पठन मोड</h3>
              <p>
                {shieldNotice || 'यह पुस्तक केवल वेबसाइट पर पढ़ने हेतु सुरक्षित है — कॉपी, प्रिंट व स्क्रीनशॉट निषिद्ध हैं।'}
              </p>
              <span className="a4-shield-resume-pill">पठन जारी रखने हेतु क्लिक करें</span>
            </div>
          )}

          {/* VIEW A: CLOSED A4 TRUST HARDCOVER BOOK */}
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
                  <div className="a4-cover-trust-top">
                    <img src={logoHD} alt="RBJJT Trust Emblem" draggable={false} className="a4-cover-logo" />
                    <span className="a4-cover-trust-name">{PARITRANA_BOOK_META.trustName}</span>
                    <span className="a4-cover-trust-reg">{PARITRANA_BOOK_META.trustBadge}</span>
                  </div>

                  <div className="a4-cover-title-block">
                    <h2 className="a4-cover-book-title">{PARITRANA_BOOK_META.title}</h2>
                    <span className="a4-cover-book-sub">{PARITRANA_BOOK_META.subtitle}</span>
                    <span className="a4-cover-book-note">{PARITRANA_BOOK_META.romanSubtitle}</span>
                  </div>

                  <div className="a4-cover-art-wrap">
                    <img
                      src={bookCoverCrestArt}
                      alt="अशोक धर्मचक्र व कमल मंगल आवरण"
                      draggable={false}
                      className="a4-cover-center-img"
                    />
                  </div>

                  <div className="a4-cover-bottom-block">
                    <span className="a4-cover-motto">“ नमो तस्स भगवतो अरहतो सम्मासम्बुद्धस्स ”</span>
                    <span className="a4-open-book-cta">
                      <BookOpen size={17} />
                      <span>पवित्र ग्रंथ खोलें (Open Book)</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* VIEW B: OPENED TWO-PAGE A4 BOOK SPREAD */}
          {currentSpread.type !== 'cover' && (
            <div key={currentSpread.id} className="a4-open-spread-shell">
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
                  {/* SPREAD 1: MANGALACHARAN & KHAMA-YACHANA (LEFT) + TRUST PREFACE (RIGHT) */}
                  {currentSpread.type === 'preface' && (
                    <>
                      <div className="a4-book-page a4-page-left">
                        {renderPageWatermark()}
                        <div className="a4-running-header">
                          <span>{PARITRANA_BOOK_META.trustName}</span>
                          <span>मङ्गलाचरणं</span>
                        </div>

                        <div className="a4-chapter-banner">
                          <span className="a4-chapter-kicker">पुस्तक शुभारम्भ • Mangalacharanam &amp; Khama-Yachana</span>
                          <h2 className="a4-chapter-title">मङ्गलाचरणं एवं खमा-याचना</h2>
                          <p className="a4-chapter-sub">नमो तस्स भगवतो अरहतो सम्मासम्बुद्धस्स</p>
                        </div>

                        <div className="a4-page-body">
                          <div className="a4-page-art-slot a4-page-art-top">
                            <img
                              src={bookDhyanaArt}
                              alt="तथागत बुद्ध ध्यान व बोधि मण्डल"
                              draggable={false}
                              className="a4-inline-art a4-inline-art-sm"
                            />
                          </div>

                          <h3 className="a4-col-label">मङ्गलाचरणं (पालि व हिन्दी)</h3>
                          <FormattedBookText text={PARITRANA_BOOK_META.mangalacharanPali} className="a4-pali-text" isPali={true} />
                          <FormattedBookText text={PARITRANA_BOOK_META.mangalacharanHindi} className="a4-hindi-text" isPali={false} />

                          <span className="a4-hairline-rule a4-hairline-centered" aria-hidden="true"></span>

                          <h3 className="a4-col-label">खमा-याचना</h3>
                          <FormattedBookText text={PARITRANA_BOOK_META.khamayachanaPali} className="a4-pali-text" isPali={true} />
                          <FormattedBookText text={PARITRANA_BOOK_META.khamayachanaHindi} className="a4-hindi-text" isPali={false} />
                        </div>

                        <div className="a4-page-footer">
                          <span>— ०१ —</span>
                        </div>
                      </div>

                      <div className="a4-book-spine" aria-hidden="true"></div>

                      <div className="a4-book-page a4-page-right">
                        {renderPageWatermark()}
                        <div className="a4-running-header">
                          <span>{PARITRANA_BOOK_META.title}</span>
                          <span>ट्रस्ट प्राक्कथन</span>
                        </div>

                        <div className="a4-chapter-banner">
                          <span className="a4-chapter-kicker">प्रकाशन प्राक्कथन • सारनाथ संस्करण</span>
                          <h2 className="a4-chapter-title">ट्रस्ट की ओर से मंगल संदेश</h2>
                          <p className="a4-chapter-sub">{PARITRANA_BOOK_META.trustName} • {PARITRANA_BOOK_META.trustBadge}</p>
                        </div>

                        <div className="a4-page-body">
                          <FormattedBookText
                            text={`परम कारुणिक तथागत सम्यक् सम्बुद्ध के शील, समाधि और प्रज्ञा रूपी सद्धर्म का जन-जन तक प्रसार करने हेतु ${PARITRANA_BOOK_META.trustName} द्वारा यह पावन सचित्र डिजिटल परित्राण एवं पालि-सुत्त संग्रह समर्पित है ।

इस ग्रन्थ में नित्य वन्दना, त्रिशरण, पंचशील, अष्टशील, अष्ट बुद्ध पूजा, बुद्ध-धम्म-संघ वन्दना, नवगुण गाथा, जयमंगल अष्टगाथा तथा मङ्गल-रतन-करणीयमेत्त व महासमय आदि समस्त महापरित्राण सूत्रों के मूल पालि पाठ एवं सरल पद्य-बद्ध हिन्दी अर्थ संकलित हैं ।

सभी पाठक देवनागरी तथा अंग्रेजी रोमन-पालि नामों द्वारा किसी भी सूत्र को सरलता से खोजकर यहीं वेबसाइट पर पठन कर सकते हैं ।`}
                            className="a4-hindi-text"
                            isPali={false}
                          />

                          <p className="book-benediction-line">
                            “ भवतु सब्बमङ्गलं — सभी प्राणी सुखी हों ! ”
                          </p>

                          <div className="a4-page-art-slot a4-page-art-bottom">
                            <img
                              src={bookTipitakaArt}
                              alt="त्रिपिटक पाण्डुलिपि व कमल पुष्प"
                              draggable={false}
                              className="a4-inline-art"
                            />
                            <span className="a4-art-caption">पावन धम्म ग्रन्थ — ऋषिपत्तन, सारनाथ संस्करण</span>
                          </div>
                        </div>

                        <div className="a4-page-footer">
                          <span>— ०२ —</span>
                        </div>
                      </div>
                    </>
                  )}

                  {/* SPREAD 2: CLICKABLE BILINGUAL INDEX */}
                  {currentSpread.type === 'index' && (
                    <>
                      <div className="a4-book-page a4-page-left">
                        {renderPageWatermark()}
                        <div className="a4-running-header">
                          <span>{PARITRANA_BOOK_META.title}</span>
                          <span>विषय-सूची (भाग १)</span>
                        </div>

                        <div className="a4-chapter-banner">
                          <span className="a4-chapter-kicker">संपूर्ण ग्रन्थ अनुक्रमणिका • Bilingual Index</span>
                          <h2 className="a4-chapter-title">परित्राण एवं पालि-सुत्त अनुक्रमणिका</h2>
                          <p className="a4-chapter-sub">किसी भी अध्याय पर क्लिक करें या ऊपर खोजें (Search by English/Hindi)</p>
                        </div>

                        <div className="a4-index-filter-row no-print">
                          {PARITRANA_CATEGORIES.map((cat) => (
                            <button
                              key={cat.id}
                              type="button"
                              onClick={() => setIndexCategory(cat.id)}
                              className={`a4-index-filter-btn ${indexCategory === cat.id ? 'active' : ''}`}
                            >
                              {cat.label}
                            </button>
                          ))}
                        </div>

                        <ul className="a4-index-list">
                          {leftIndexList.map((ch) => (
                            <li key={ch.id}>
                              <button
                                type="button"
                                onClick={() => handleJumpToChapter(ch.id)}
                                className="a4-index-row-btn"
                              >
                                <div className="a4-index-row-top">
                                  <span className="a4-index-name">{ch.chapterNo}. {ch.title}</span>
                                  <span className="a4-index-pg">अध्याय {ch.chapterNo}</span>
                                </div>
                                {ch.romanTitle && (
                                  <span className="a4-index-roman">{ch.romanTitle}</span>
                                )}
                              </button>
                            </li>
                          ))}
                        </ul>

                        <div className="a4-page-art-slot a4-page-art-bottom">
                          <img
                            src={bookSanghaArt}
                            alt="आर्य संघ भिक्षापात्र व चीवर"
                            draggable={false}
                            className="a4-inline-art a4-inline-art-sm"
                          />
                        </div>

                        <div className="a4-page-footer">
                          <span>— ०३ —</span>
                        </div>
                      </div>

                      <div className="a4-book-spine" aria-hidden="true"></div>

                      <div className="a4-book-page a4-page-right">
                        {renderPageWatermark()}
                        <div className="a4-running-header">
                          <span>विषय-सूची (भाग २)</span>
                          <span>{PARITRANA_BOOK_META.subtitle}</span>
                        </div>

                        <div className="a4-chapter-banner">
                          <span className="a4-chapter-kicker">महापरित्राण सुत्त, जातक व समापन पाठ</span>
                          <h2 className="a4-chapter-title">प्रमुख सुत्त एवं मंगल पाठ</h2>
                          <p className="a4-chapter-sub">अंग्रेजी नाम से भी खोजकर पठन किया जा सकता है</p>
                        </div>

                        <ul className="a4-index-list">
                          {rightIndexList.map((ch) => (
                            <li key={ch.id}>
                              <button
                                type="button"
                                onClick={() => handleJumpToChapter(ch.id)}
                                className="a4-index-row-btn"
                              >
                                <div className="a4-index-row-top">
                                  <span className="a4-index-name">{ch.chapterNo}. {ch.title}</span>
                                  <span className="a4-index-pg">अध्याय {ch.chapterNo}</span>
                                </div>
                                {ch.romanTitle && (
                                  <span className="a4-index-roman">{ch.romanTitle}</span>
                                )}
                              </button>
                            </li>
                          ))}
                        </ul>

                        <div className="a4-page-art-slot a4-page-art-bottom">
                          <img
                            src={bookStupaArt}
                            alt="पावन बौद्ध स्तूप व सूर्य चन्द्र"
                            draggable={false}
                            className="a4-inline-art a4-inline-art-bal"
                          />
                          <span className="a4-art-caption">सब्ब-कल्याण धम्म स्तूप</span>
                        </div>

                        <div className="a4-page-footer">
                          <span>— ०४ —</span>
                        </div>
                      </div>
                    </>
                  )}

                  {/* SPREADS 3..N-1: PAGINATED CHAPTERS 01..42 */}
                  {currentSpread.type === 'chapter' && currentSpread.chapter && (
                    renderChapterPages(
                      currentSpread,
                      String(spreadIndex * 2 - 1).padStart(2, '0'),
                      String(spreadIndex * 2).padStart(2, '0')
                    )
                  )}

                  {/* FINAL SPREAD: CLOSING BLESSING & TRUST BACK COVER */}
                  {currentSpread.type === 'back-cover' && (
                    <>
                      <div className="a4-book-page a4-page-left">
                        {renderPageWatermark()}
                        <div className="a4-running-header">
                          <span>पुण्यानुमोदन व मंगल कामना</span>
                          <span>{PARITRANA_BOOK_META.trustName}</span>
                        </div>

                        <div className="a4-chapter-banner">
                          <span className="a4-chapter-kicker">परित्राण समापन</span>
                          <h2 className="a4-chapter-title">सब्ब-कल्याण पुण्य संकल्प</h2>
                          <p className="a4-chapter-sub">समस्त प्राणियों के सुख व दुःख-मुक्ति हेतु प्रार्थना</p>
                        </div>

                        <div className="a4-page-body">
                          <FormattedBookText
                            text={`इस पावन महापरित्राण एवं पालि-सुत्त संग्रह के अध्ययन, श्रवण व पठन से संचित होने वाला समस्त कुशल पुण्य हमारे माता-पिता, गुरुजन, भिक्षु संघ, उपासक-उपासिकाओं तथा समस्त लोक के प्राणियों के सुख, शांति और दुःख-मुक्ति हेतु समर्पित हो ।`}
                            className="a4-hindi-text"
                            isPali={false}
                          />

                          <p className="book-benediction-line">
                            साधु ! साधु !! साधु !!!
                            <br />
                            भवतु सब्बमङ्गलं — सबका मंगल हो !
                          </p>

                          <div className="a4-page-art-slot a4-page-art-bottom">
                            <img
                              src={bookPujaArt}
                              alt="श्रद्धा प्रदीप व कमल पुष्प"
                              draggable={false}
                              className="a4-inline-art"
                            />
                            <span className="a4-art-caption">धम्म प्रदीप — शान्ति व मैत्री</span>
                          </div>
                        </div>

                        <div className="a4-page-footer">
                          <span>— समापन —</span>
                        </div>
                      </div>

                      <div className="a4-book-spine" aria-hidden="true"></div>

                      <div className="a4-book-page a4-page-right a4-back-cover-page">
                        {renderPageWatermark()}
                        <CornerLotusOrnament position="bottom-left" />
                        <CornerLotusOrnament position="bottom-right" />

                        <div className="a4-back-cover-inner">
                          <img src={logoHD} alt="RBJJT Emblem" draggable={false} className="a4-cover-logo" />
                          <h2 className="a4-back-quote-pali">{PARITRANA_BOOK_META.closingQuotePali}</h2>
                          <p className="a4-back-quote-hindi">{PARITRANA_BOOK_META.closingQuoteHindi}</p>

                          <img
                            src={bookCoverCrestArt}
                            alt="अशोक धर्मचक्र व बोधि आवरण"
                            draggable={false}
                            className="a4-inline-art a4-inline-art-sm"
                          />

                          <div className="a4-back-org-meta">
                            <strong>{TRUST_INFO.nameHi}</strong>
                            <span>{TRUST_INFO.regNo}</span>
                            <span>{TRUST_INFO.headquarters}</span>
                            <span>संपर्क: {TRUST_INFO.phone} • {TRUST_INFO.email}</span>
                          </div>

                          <div className="a4-back-actions no-print">
                            <button
                              type="button"
                              onClick={() => goToSpread(2, true)}
                              className="a4-close-book-btn"
                            >
                              <BookOpen size={15} />
                              <span>अनुक्रमणिका खोलें</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => goToSpread(0, true)}
                              className="a4-close-book-btn"
                            >
                              <RotateCcw size={15} />
                              <span>मुख्य आवरण पर जाएं</span>
                            </button>
                          </div>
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
