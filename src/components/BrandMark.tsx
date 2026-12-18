import React from 'react';

export const DesireSpaceEmblem: React.FC<{ className?: string }> = ({
  className = 'w-11 h-11',
}) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="2"
      y="2"
      width="44"
      height="44"
      rx="14"
      fill="#120F1C"
      stroke="url(#desireBorder)"
      strokeWidth="1.25"
    />
    <path
      d="M24 11C17.3726 11 12 16.3726 12 23C12 29.6274 17.3726 35 24 35C27.5 35 30.65 33.49 32.84 31.08C28.88 31.78 25 28.73 25 24.5C25 20.8 27.68 17.73 31.2 17.12C29.27 13.48 26.82 11 24 11Z"
      fill="url(#desireFill)"
    />
    <circle cx="33.5" cy="14.5" r="2.25" fill="#E9D5FF" />
    <defs>
      <linearGradient id="desireBorder" x1="2" y1="2" x2="46" y2="46" gradientUnits="userSpaceOnUse">
        <stop stopColor="#C084FC" stopOpacity="0.6" />
        <stop offset="1" stopColor="#6B21A8" stopOpacity="0.2" />
      </linearGradient>
      <linearGradient id="desireFill" x1="12" y1="11" x2="34" y2="35" gradientUnits="userSpaceOnUse">
        <stop stopColor="#E9D5FF" />
        <stop offset="1" stopColor="#9333EA" />
      </linearGradient>
    </defs>
  </svg>
);

export const DesireSpaceLockup: React.FC = () => (
  <div className="inline-flex items-center gap-3.5">
    <DesireSpaceEmblem className="w-11 h-11 shrink-0" />
    <div className="text-left">
      <div className="font-display text-lg sm:text-xl font-semibold tracking-[0.14em] text-purple-100 leading-none">
        DESIRE SPACE
      </div>
      <div className="text-xs text-[#A19EB3] mt-1">
        Curated inside LOVIA Talk · 18+ Private Sanctuary
      </div>
    </div>
  </div>
);
