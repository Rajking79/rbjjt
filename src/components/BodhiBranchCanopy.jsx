import React from 'react';

/**
 * Slim, continuous top Bodhi-branch & lotus garland strictly bounded
 * within the top 56px strip so leaves and blossoms never touch portrait or text.
 */
export function BodhiBranchCanopy() {
  return (
    <div className="founder-branch-canopy" aria-hidden="true">
      <svg
        className="founder-branch-garland-svg"
        viewBox="0 0 1400 64"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="canopyLeafGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#B8C792" />
            <stop offset="100%" stopColor="#7E9456" />
          </linearGradient>
          <linearGradient id="canopyLotusGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFF7EA" />
            <stop offset="65%" stopColor="#F5DCB8" />
            <stop offset="100%" stopColor="#D4751A" />
          </linearGradient>
        </defs>

        {/* Left Graceful Arching Branch */}
        <path
          d="M0 14 C160 12, 340 34, 520 26 C600 22, 645 24, 672 30"
          stroke="#5C3820"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        {/* Right Mirrored Graceful Arching Branch */}
        <path
          d="M1400 14 C1240 12, 1060 34, 880 26 C800 22, 755 24, 728 30"
          stroke="#5C3820"
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {/* Left Side Bodhi Leaves (Strictly y <= 48) */}
        <path d="M58 14 C68 3, 86 3, 94 14 C80 23, 66 23, 58 14 Z" fill="url(#canopyLeafGrad)" stroke="#4A2E1B" strokeWidth="1.2" />
        <path d="M126 16 C116 28, 122 42, 138 42 C146 31, 140 20, 126 16 Z" fill="url(#canopyLeafGrad)" stroke="#4A2E1B" strokeWidth="1.2" />
        <path d="M210 20 C222 8, 240 10, 246 22 C232 30, 218 29, 210 20 Z" fill="url(#canopyLeafGrad)" stroke="#4A2E1B" strokeWidth="1.2" />
        <path d="M300 26 C290 38, 298 50, 314 48 C320 38, 312 28, 300 26 Z" fill="url(#canopyLeafGrad)" stroke="#4A2E1B" strokeWidth="1.2" />
        <path d="M388 28 C400 16, 418 17, 424 28 C410 37, 396 36, 388 28 Z" fill="url(#canopyLeafGrad)" stroke="#4A2E1B" strokeWidth="1.2" />
        <path d="M480 26 C472 38, 480 50, 496 47 C502 37, 494 27, 480 26 Z" fill="url(#canopyLeafGrad)" stroke="#4A2E1B" strokeWidth="1.2" />
        <path d="M578 24 C588 13, 606 13, 612 24 C599 33, 585 33, 578 24 Z" fill="url(#canopyLeafGrad)" stroke="#4A2E1B" strokeWidth="1.15" />

        {/* Right Side Bodhi Leaves (Mirrored, Strictly y <= 48) */}
        <path d="M1342 14 C1332 3, 1314 3, 1306 14 C1320 23, 1334 23, 1342 14 Z" fill="url(#canopyLeafGrad)" stroke="#4A2E1B" strokeWidth="1.2" />
        <path d="M1274 16 C1284 28, 1278 42, 1262 42 C1254 31, 1260 20, 1274 16 Z" fill="url(#canopyLeafGrad)" stroke="#4A2E1B" strokeWidth="1.2" />
        <path d="M1190 20 C1178 8, 1160 10, 1154 22 C1168 30, 1182 29, 1190 20 Z" fill="url(#canopyLeafGrad)" stroke="#4A2E1B" strokeWidth="1.2" />
        <path d="M1100 26 C1110 38, 1102 50, 1086 48 C1080 38, 1088 28, 1100 26 Z" fill="url(#canopyLeafGrad)" stroke="#4A2E1B" strokeWidth="1.2" />
        <path d="M1012 28 C1000 16, 982 17, 976 28 C990 37, 1004 36, 1012 28 Z" fill="url(#canopyLeafGrad)" stroke="#4A2E1B" strokeWidth="1.2" />
        <path d="M920 26 C928 38, 920 50, 904 47 C898 37, 906 27, 920 26 Z" fill="url(#canopyLeafGrad)" stroke="#4A2E1B" strokeWidth="1.2" />
        <path d="M822 24 C812 13, 794 13, 788 24 C801 33, 815 33, 822 24 Z" fill="url(#canopyLeafGrad)" stroke="#4A2E1B" strokeWidth="1.15" />

        {/* Subtle Side Lotus Buds */}
        <circle cx="176" cy="21" r="3.8" fill="#D4751A" stroke="#4A2E1B" strokeWidth="1.1" />
        <circle cx="348" cy="30" r="3.4" fill="#EAA243" stroke="#4A2E1B" strokeWidth="1" />
        <circle cx="536" cy="26" r="3.5" fill="#D4751A" stroke="#4A2E1B" strokeWidth="1.1" />
        <circle cx="1224" cy="21" r="3.8" fill="#D4751A" stroke="#4A2E1B" strokeWidth="1.1" />
        <circle cx="1052" cy="30" r="3.4" fill="#EAA243" stroke="#4A2E1B" strokeWidth="1" />
        <circle cx="864" cy="26" r="3.5" fill="#D4751A" stroke="#4A2E1B" strokeWidth="1.1" />

        {/* Center Joining Saffron Lotus Blossom */}
        <g transform="translate(700, 30)">
          <path d="M0 -18 C5 -10, 6 -1, 0 7 C-6 -1, -5 -10, 0 -18 Z" fill="url(#canopyLotusGrad)" stroke="#4A2E1B" strokeWidth="1.3" />
          <path d="M0 7 C-9 3, -14 -5, -12 -13 C-6 -9, -3 -2, 0 7 Z" fill="#FFF7EA" stroke="#4A2E1B" strokeWidth="1.2" />
          <path d="M0 7 C9 3, 14 -5, 12 -13 C6 -9, 3 -2, 0 7 Z" fill="#FFF7EA" stroke="#4A2E1B" strokeWidth="1.2" />
          <path d="M0 7 C-12 7, -18 2, -20 -6 C-13 -4, -7 1, 0 7 Z" fill="#F2CFA0" stroke="#4A2E1B" strokeWidth="1.15" />
          <path d="M0 7 C12 7, 18 2, 20 -6 C13 -4, 7 1, 0 7 Z" fill="#F2CFA0" stroke="#4A2E1B" strokeWidth="1.15" />
        </g>
      </svg>
    </div>
  );
}
