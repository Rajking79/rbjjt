import React, { useState, useEffect } from 'react';
import { BodhiBranchCanopy } from './BodhiBranchCanopy';
import { CornerLotusOrnament } from './CornerLotusOrnament';
import founderCutout from '../assets/founder-cutout.png';

const FOUNDER_QUOTES = [
  "“मनुष्य अपने कर्मों से ही श्रेष्ठ बनता है, जन्म से नहीं। जब तक समाज के अंतिम व्यक्ति तक शिक्षा, शील और करुणा का प्रकाश नहीं पहुँचेगा, तब तक समतामूलक समाज की कल्पना अधूरी है।”",
  "“शिक्षा केवल अक्षर ज्ञान नहीं, बल्कि अंधविश्वास, पाखंड और अज्ञानता से मुक्त होकर तर्कसंगत व प्रबुद्ध जीवन जीने की सच्ची चेतना है।”",
  "“दहेज-मुक्त विवाह, नशामुक्त परिवार और पंचशील का आचरण ही एक स्वस्थ, सुरक्षित और स्वाभिमानी समाज की मजबूत नींव हैं।”",
  "“तथागत बुद्ध का धम्म किसी एक वर्ग का नहीं, बल्कि प्रत्येक मानव के भीतर शील, समाधि, प्रज्ञा और बंधुत्व जगाने का कल्याणकारी पथ है।”",
  "“जब हम वंचित और निर्धन बच्चों के हाथ में पुस्तक तथा मन में आत्मविश्वास देते हैं, तभी सच्चे अर्थों में प्रबुद्ध भारत का निर्माण होता है।”",
  "“मैत्री और करुणा से बड़ा कोई धर्म नहीं है — मन की निर्मलता और निस्वार्थ सेवा से ही सारनाथ की धम्म ज्योति हर घर तक पहुँच सकती है।”"
];

const MONK_PILLARS_WORDS = [
  {
    tag: 'शील एवं सदाचार',
    text: 'पाखंड, अंधविश्वास और रूढ़ियों से मुक्त होकर शुद्ध आचरण, सत्य तथा अहिंसा के पंचशील मार्ग पर चलना।'
  },
  {
    tag: 'शिक्षा एवं प्रज्ञा',
    text: 'अज्ञानता के अंधकार को मिटाकर समाज के अंतिम व्यक्ति तक निःशुल्क शिक्षा, विवेक और वैज्ञानिक चेतना पहुँचाना।'
  },
  {
    tag: 'समता एवं करुणा',
    text: 'जाति-भेद से ऊपर उठकर बंधुत्व, मैत्री और मानव कल्याण हेतु सारनाथ की पावन भूमि से जन-जागरण का संकल्प।'
  }
];

// Comfortable 11.5 seconds per quote so every visitor can read unhurriedly
const QUOTE_INTERVAL_MS = 11500;

export function FounderSection() {
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % FOUNDER_QUOTES.length);
    }, QUOTE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="founder" className="founder-section-serene founder-monk-editorial founder-sanctuary-band">
      {/* Overhanging Bodhi Tree Branches, Leaves & Lotuses at Top */}
      <BodhiBranchCanopy />

      {/* Lower Corner Lotus & Leaf Flourishes */}
      <CornerLotusOrnament position="bottom-left" />
      <CornerLotusOrnament position="bottom-right" />

      <div className="founder-wide-container">
        <div className="founder-balanced-grid">
          {/* Left Top-Corner Column: Circular Portrait + Name Directly Below */}
          <div className="founder-identity-col">
            <div className="founder-circle-frame">
              <img
                src={founderCutout}
                alt="पूज्यनीय भिक्खु बुद्ध ज्योति जी"
                className="founder-circle-img"
              />
            </div>

            <div className="founder-identity-text">
              <span className="founder-identity-role">संस्थापक एवं मुख्य संरक्षक</span>
              <h2 className="founder-identity-name">पूज्यनीय भिक्खु बुद्ध ज्योति जी</h2>
              <span className="founder-identity-place">बौद्ध भिक्खु • ऋषिपत्तन, सारनाथ (वाराणसी)</span>
            </div>
          </div>

          {/* Right Wide Column: Trust-Aligned Heading, Unhurried Rotating Quotes & Mission */}
          <div className="founder-words-col">
            <div className="founder-words-header">
              <span className="founder-words-kicker">संस्थापक ध्येय एवं धम्म विचार</span>
              <div className="founder-quote-slot">
                <blockquote key={quoteIndex} className="founder-monk-lead-quote founder-quote-fade">
                  {FOUNDER_QUOTES[quoteIndex]}
                </blockquote>
              </div>
            </div>

            <p className="founder-words-summary">
              राष्ट्रीय बौद्ध जन जागरण ट्रस्ट (सारनाथ, वाराणसी) के माध्यम से पूज्यनीय भिक्खु बुद्ध ज्योति जी समाज में शिक्षा, दीक्षा, स्वास्थ्य, संस्कार और सुरक्षा के पंच आधार स्तंभों को सशक्त कर रहे हैं। ट्रस्ट का मुख्य उद्देश्य जरूरतमंद बच्चों को पठन-पाठन सहायता, दहेज-मुक्त आवाह-विवाह, नशामुक्ति जागरूकता और तथागत बुद्ध के समतामूलक धम्म से जोड़कर एक प्रबुद्ध व करुणामय समाज का निर्माण करना है।
            </p>

            {/* 3 Crisp Decorated Word Columns */}
            <div className="founder-words-trio">
              {MONK_PILLARS_WORDS.map((item) => (
                <div key={item.tag} className="founder-word-pillar">
                  <span className="founder-word-leaf" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                      <path d="M3 16 C4 8, 10 3, 17 3 C16 10, 11 16, 3 16 Z" fill="#A8BA82" stroke="#4A2E1B" strokeWidth="1.25" />
                      <path d="M3 16 Q10 10 16 4" stroke="#4A2E1B" strokeWidth="0.9" />
                    </svg>
                  </span>
                  <h4>{item.tag}</h4>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
