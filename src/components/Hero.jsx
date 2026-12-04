import React, { useState, useEffect, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { buildSacredPlacesQueue } from '../data/buddhaThoughts';
import { CornerLotusOrnament } from './CornerLotusOrnament';

const TRUST_CORE_OBJECTIVES = [
  {
    num: "उद्देश्य ०१",
    title: "धम्म प्रचार एवं शील दीक्षा",
    focus: "त्रिशरण, पंचशील व सदाचार",
    detail: "भगवान बुद्ध के कल्याणकारी धम्म का प्रसार एवं अंधविश्वास-मुक्त प्रबुद्ध समाज का निर्माण।"
  },
  {
    num: "उद्देश्य ०२",
    title: "बाल एवं युवा शिक्षा सहयोग",
    focus: "प्रज्ञा और स्वावलंबन",
    detail: "निर्धन व वंचित परिवारों के विद्यार्थियों को पाठ्य-पुस्तक व स्टेशनरी सहयोग तथा नैतिक शिक्षा मार्गदर्शन।"
  },
  {
    num: "उद्देश्य ०३",
    title: "दहेज-मुक्त विवाह व समता",
    focus: "संस्कार व सामाजिक एकता",
    detail: "बिना दहेज और आडंबर के सादगीपूर्ण बौद्ध रीति से आवाह-विवाह व पारिवारिक समरसता की स्थापना।"
  },
  {
    num: "उद्देश्य ०४",
    title: "ध्यान, योग एवं आरोग्य जागरूकता",
    focus: "स्वस्थ तन व शांत मन",
    detail: "विपश्यना ध्यान साधना, योगाभ्यास व नशामुक्ति संवाद द्वारा निरोगी समाज का संकल्प।"
  }
];

const SLIDE_INTERVAL_MS = 8500;

export function Hero() {
  const slides = useMemo(() => buildSacredPlacesQueue(), []);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || slides.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isPaused, slides.length]);

  const currentSlide = slides[activeIndex] || slides[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <section id="home" className="hero-section hero-section-serene">
      {/* Main Hero Showcase Stage with 4 Corner Flowers & Extreme Outer Side Arrows */}
      <div className="hero-stage-outer">
        {/* 4 Matching Botanical Lotus & Bodhi-Leaf Corner Flowers */}
        <CornerLotusOrnament position="top-left" />
        <CornerLotusOrnament position="top-right" />
        <CornerLotusOrnament position="bottom-left" />
        <CornerLotusOrnament position="bottom-right" />

        {/* Extreme Left Side Arrow */}
        <button
          type="button"
          onClick={handlePrev}
          className="hero-side-arrow hero-side-arrow-left"
          aria-label="पिछला स्थान"
          title="पिछला स्थान"
        >
          <ChevronLeft size={22} />
        </button>

        {/* Extreme Right Side Arrow */}
        <button
          type="button"
          onClick={handleNext}
          className="hero-side-arrow hero-side-arrow-right"
          aria-label="अगला स्थान"
          title="अगला स्थान"
        >
          <ChevronRight size={22} />
        </button>

        <div className="container">
          {/* Synchronized Text + Pure Transparent Illustration (Animated Together) */}
          <div key={currentSlide.id} className="hero-grid hero-wisdom-grid hero-wisdom-animate">
            {/* Left Column: Centered, Fixed-Width Tapered Editorial Hierarchy */}
            <div className="hero-content hero-content-centered">
              <div className="hero-step-kicker">
                <span>{currentSlide.placeBadge}</span>
              </div>

              <h1 className="hero-title hero-wisdom-title">
                {currentSlide.headline}
              </h1>

              <p className="hero-desc hero-wisdom-thought">
                {currentSlide.thought}
              </p>

              <span className="hero-center-rule" aria-hidden="true"></span>

              <p className="hero-source-line">
                {currentSlide.source}
              </p>
            </div>

            {/* Right Column: Pure Background-Free Transparent Illustration + Burmese Caption Below Only */}
            <div className="hero-visual-seamless">
              <img
                src={currentSlide.image}
                alt={currentSlide.sceneTitle}
                className="hero-illustration-pure"
              />
              <div className="hero-image-caption-block">
                <span className="hero-place-name">{currentSlide.sceneTitle}</span>
                <span className="hero-burmese-caption">{currentSlide.burmeseWord}</span>
              </div>
            </div>
          </div>

          {/* Spacious Standalone Pause / Play & Mobile Controls */}
          <div className="hero-slide-footer-controls">
            <button
              type="button"
              onClick={handlePrev}
              className="hero-mobile-nav-btn"
              aria-label="पिछला स्थान"
            >
              <ChevronLeft size={16} />
              <span>पिछला</span>
            </button>

            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              className="hero-pause-pill"
              aria-label={isPaused ? 'स्वतः बदलना चालू करें' : 'स्लाइड रोकें'}
            >
              {isPaused ? <Play size={14} /> : <Pause size={14} />}
              <span>{isPaused ? 'जारी रखें' : 'रोकें'}</span>
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="hero-mobile-nav-btn"
              aria-label="अगला स्थान"
            >
              <span>अगला</span>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* संस्था के प्रमुख उद्देश्य (Wide Edge-to-Edge Centered Editorial Strip, No Images) */}
      <div className="hero-objectives-band">
        <div className="hero-four-events-wrap">
          <div className="hero-four-events-head">
            <h2 className="hero-objectives-heading">राष्ट्रीय बौद्ध जन जागरण ट्रस्ट के प्रमुख उद्देश्य</h2>
          </div>
          <div className="hero-four-events-grid hero-objectives-grid">
            {TRUST_CORE_OBJECTIVES.map((item) => (
              <div
                key={item.num}
                className="hero-event-card hero-objective-cell"
              >
                <span className="hero-objective-num">{item.num}</span>
                <h3 className="hero-objective-title">{item.title}</h3>
                <span className="hero-objective-focus">{item.focus}</span>
                <p className="hero-objective-detail">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
