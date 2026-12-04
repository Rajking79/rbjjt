import React from 'react';

export function MarqueeBanner() {
  const items = [
    "☸️ राष्ट्रीय बौद्ध जन जागरण ट्रस्ट (Reg. No. 069/16)",
    "🌸 तथागत बुद्ध का संदेश: शील, समाधि और प्रज्ञा",
    "📚 जरूरतमंद व वंचित बच्चों हेतु कॉपी-पुस्तक सहयोग एवं शिक्षा मार्गदर्शन",
    "💍 दहेज-मुक्त सादगीपूर्ण आवाह-विवाह संस्कार एवं सामाजिक स्मृति प्रमाण-पत्र",
    "🧘 योग, आनापानसति एवं विपश्यना ध्यान साधना व नशामुक्ति संवाद",
    "🛡️ महिला सम्मान, आत्मविश्वास एवं नागरिक अधिकार जागरूकता",
    "✨ भवतु सब्ब मंगलं • सर्वजन हिताय, सर्वजन सुखाय"
  ];

  return (
    <div className="marquee-wrapper" role="marquee" aria-label="Buddhist news and mantra marquee">
      <div className="marquee-content">
        {items.map((item, idx) => (
          <span key={`item-1-${idx}`} className="marquee-item">
            {item}
            <span className="marquee-separator">•</span>
          </span>
        ))}
      </div>
      <div className="marquee-content" aria-hidden="true">
        {items.map((item, idx) => (
          <span key={`item-2-${idx}`} className="marquee-item">
            {item}
            <span className="marquee-separator">•</span>
          </span>
        ))}
      </div>
    </div>
  );
}
