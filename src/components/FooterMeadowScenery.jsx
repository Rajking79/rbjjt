import React from 'react';
import thickBranchLeftImg from '../assets/footer-branch-thick-left.png';
import thickBranchRightImg from '../assets/footer-branch-thick-right.png';
import bodhiUprightImg from '../assets/footer-bodhi-upright.png';
import bodhiBranchImg from '../assets/footer-bodhi-branch.png';

/**
 * Combines thick overhanging Bodhi branches at the top-left/top-right
 * with compact real Bodhi trees resting on the bottom meadow grass.
 */
export function FooterMeadowScenery() {
  return (
    <div className="footer-scenery-layer" aria-hidden="true">
      {/* Top-Left & Top-Right Thick Arching Bodhi Branches */}
      <img
        src={thickBranchLeftImg}
        alt=""
        className="footer-thick-branch footer-thick-branch-left"
      />
      <img
        src={thickBranchRightImg}
        alt=""
        className="footer-thick-branch footer-thick-branch-right"
      />

      {/* Bottom-Left & Bottom-Right Real Bodhi Trees on Meadow Grass */}
      <img
        src={bodhiUprightImg}
        alt=""
        className="footer-bottom-tree footer-bottom-tree-left"
      />
      <img
        src={bodhiBranchImg}
        alt=""
        className="footer-bottom-tree footer-bottom-tree-right"
      />

      {/* Slim Continuous Bottom Green Meadow Grass */}
      <svg
        className="footer-bottom-grass"
        viewBox="0 0 1440 32"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="meadowBackGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#B8C792" />
            <stop offset="100%" stopColor="#8CA265" />
          </linearGradient>
          <linearGradient id="meadowFrontGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9EB374" />
            <stop offset="100%" stopColor="#6D8547" />
          </linearGradient>
        </defs>

        <path
          d="M0 18 C140 8, 280 22, 420 13 C580 5, 720 20, 880 12 C1040 5, 1200 20, 1340 12 C1385 10, 1415 12, 1440 16 L1440 32 L0 32 Z"
          fill="url(#meadowBackGrad)"
          opacity="0.78"
        />
        <path
          d="M0 22 C110 15, 220 25, 340 18 C460 11, 590 24, 720 18 C850 11, 980 24, 1110 17 C1240 11, 1350 22, 1440 18 L1440 32 L0 32 Z"
          fill="url(#meadowFrontGrad)"
          stroke="#4A2E1B"
          strokeWidth="0.9"
        />
      </svg>
    </div>
  );
}
