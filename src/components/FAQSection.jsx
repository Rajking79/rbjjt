import React, { useState } from 'react';
import { HelpCircle, ChevronDown } from 'lucide-react';
import { REAL_FAQS } from '../data/trustData';

export function FAQSection() {
  const [openIdx, setOpenIdx] = useState(0);

  const toggle = (idx) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faqs" className="section faq-section">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <div className="badge-tag animate-bounce-subtle">
            <HelpCircle size={14} />
            <span>जिज्ञासा समाधान एवं अक्सर पूछे जाने वाले प्रश्न</span>
          </div>
          <h2 className="section-title">अक्सर पूछे जाने वाले प्रश्न (FAQs)</h2>
          <div className="title-ornament">
            <span className="dharma-wheel">☸</span>
          </div>
          <p className="section-subtitle">
            धम्माचार्य पद, विवाह संस्कार, दीक्षा प्रक्रिया, सारनाथ केंद्र एवं ट्रस्ट संचालन से संबंधित आपके सभी प्रश्नों के प्रामाणिक उत्तर।
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="faq-accordion-container">
          {REAL_FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div 
                key={idx} 
                className={`faq-item-card ${isOpen ? 'active' : ''}`}
              >
                <button
                  type="button"
                  className="faq-question-btn"
                  onClick={() => toggle(idx)}
                >
                  <span className="faq-q-text">
                    <span className="faq-q-num">Q{idx + 1}.</span>
                    {faq.q}
                  </span>
                  <ChevronDown 
                    size={20} 
                    className={`faq-arrow-icon ${isOpen ? 'rotated' : ''}`} 
                  />
                </button>

                {isOpen && (
                  <div className="faq-answer-body">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

