import React from 'react';

/**
 * Hand-crafted botanical lotus & Bodhi-leaf corner ornament matching the
 * fine dark-brown ink, cream petal, saffron, and sage-green palette
 * of the Hero Buddha illustrations.
 */
export function CornerLotusOrnament({ position = 'top-left' }) {
  return (
    <div
      className={`hero-corner-ornament hero-corner-${position}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 180 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="corner-lotus-svg"
      >
        <defs>
          <linearGradient id={`petalCream-${position}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF8EE" />
            <stop offset="65%" stopColor="#F5DFC2" />
            <stop offset="100%" stopColor="#E6AE6E" />
          </linearGradient>
          <linearGradient id={`petalSaffron-${position}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F8C27A" />
            <stop offset="100%" stopColor="#D4751A" />
          </linearGradient>
          <linearGradient id={`leafSage-${position}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#B8C792" />
            <stop offset="100%" stopColor="#7E9456" />
          </linearGradient>
        </defs>

        {/* Graceful curving corner vines */}
        <path
          d="M14 148 C18 96, 36 52, 76 26 C104 10, 134 10, 162 14"
          stroke="#5C3820"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M14 102 C36 96, 56 80, 66 56"
          stroke="#5C3820"
          strokeWidth="1.3"
          strokeLinecap="round"
        />

        {/* Upper-right Bodhi Leaf */}
        <path
          d="M106 16 C118 4, 136 8, 144 22 C130 30, 114 28, 106 16 Z"
          fill={`url(#leafSage-${position})`}
          stroke="#4A2E1B"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
        <path d="M107 16 Q126 17 142 22" stroke="#4A2E1B" strokeWidth="0.9" />

        {/* Secondary Top Bodhi Leaf */}
        <path
          d="M142 20 C154 14, 168 22, 170 36 C158 40, 146 33, 142 20 Z"
          fill={`url(#leafSage-${position})`}
          stroke="#4A2E1B"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <path d="M143 21 Q156 26 168 35" stroke="#4A2E1B" strokeWidth="0.85" />

        {/* Left-vertical Bodhi Leaf */}
        <path
          d="M16 106 C6 118, 10 136, 24 144 C32 130, 28 114, 16 106 Z"
          fill={`url(#leafSage-${position})`}
          stroke="#4A2E1B"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
        <path d="M16 107 Q18 126 23 142" stroke="#4A2E1B" strokeWidth="0.9" />

        {/* Lower-left Small Leaf */}
        <path
          d="M22 142 C16 154, 24 166, 36 168 C40 156, 34 146, 22 142 Z"
          fill={`url(#leafSage-${position})`}
          stroke="#4A2E1B"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />

        {/* Inner Small Accent Leaf */}
        <path
          d="M66 56 C78 46, 94 52, 96 66 C82 70, 70 66, 66 56 Z"
          fill={`url(#leafSage-${position})`}
          stroke="#4A2E1B"
          strokeWidth="1.2"
        />

        {/* Corner Blooming Lotus Blossom */}
        <g transform="translate(8, 8)">
          {/* Outer Left & Bottom Petals */}
          <path
            d="M16 56 C4 54, 2 38, 16 28 C28 34, 30 48, 16 56 Z"
            fill={`url(#petalCream-${position})`}
            stroke="#4A2E1B"
            strokeWidth="1.4"
          />
          <path
            d="M56 16 C54 4, 38 2, 28 16 C34 28, 48 30, 56 16 Z"
            fill={`url(#petalCream-${position})`}
            stroke="#4A2E1B"
            strokeWidth="1.4"
          />
          {/* Mid Diagonal Petals */}
          <path
            d="M18 44 C10 26, 22 14, 36 22 C36 36, 28 42, 18 44 Z"
            fill={`url(#petalCream-${position})`}
            stroke="#4A2E1B"
            strokeWidth="1.4"
          />
          <path
            d="M44 18 C26 10, 14 22, 22 36 C36 36, 42 28, 44 18 Z"
            fill={`url(#petalCream-${position})`}
            stroke="#4A2E1B"
            strokeWidth="1.4"
          />
          {/* Center Saffron Heart Petal */}
          <path
            d="M16 16 C28 12, 46 22, 52 46 C28 44, 16 32, 16 16 Z"
            fill={`url(#petalSaffron-${position})`}
            stroke="#4A2E1B"
            strokeWidth="1.45"
          />
          <path
            d="M22 22 C30 24, 38 32, 44 40"
            stroke="#5C3820"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.7"
          />
          {/* Delicate Golden Buds */}
          <circle cx="58" cy="48" r="3" fill="#D4751A" stroke="#4A2E1B" strokeWidth="1" />
          <circle cx="88" cy="30" r="2.2" fill="#E8A24B" stroke="#4A2E1B" strokeWidth="0.9" />
          <circle cx="32" cy="86" r="2.2" fill="#E8A24B" stroke="#4A2E1B" strokeWidth="0.9" />
        </g>
      </svg>
    </div>
  );
}
