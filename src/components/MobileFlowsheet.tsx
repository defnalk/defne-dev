"use client";

/**
 * SVG flowsheet for mobile and reduced-motion users.
 * Lightweight, no R3F. Renders behind content as a faint background.
 */
export default function MobileFlowsheet() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 800 1600"
      preserveAspectRatio="xMidYMid slice"
      className="md:hidden absolute inset-0 w-full h-full opacity-[0.18] text-steam-300"
    >
      <defs>
        <linearGradient id="pipe" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.4" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.05" />
        </linearGradient>
      </defs>

      {/* central pipe */}
      <rect x="395" y="40" width="10" height="1520" fill="url(#pipe)" />

      {/* feed tanks */}
      <g transform="translate(180,90)">
        <circle cx="0" cy="0" r="42" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="80" cy="0" r="42" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <text x="40" y="80" fontSize="14" fill="currentColor" textAnchor="middle"
              letterSpacing="3">FEED</text>
      </g>

      {/* reactor */}
      <g transform="translate(300,360)">
        <rect x="0" y="0" width="200" height="80" rx="40" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <text x="100" y="48" fontSize="14" fill="currentColor" textAnchor="middle"
              letterSpacing="3">REACTOR</text>
      </g>

      {/* column */}
      <g transform="translate(360,560)">
        <rect x="0" y="0" width="80" height="320" rx="20" fill="none" stroke="currentColor" strokeWidth="1.5" />
        {[60, 120, 180, 240].map((y) => (
          <line key={y} x1="0" x2="80" y1={y} y2={y} stroke="currentColor" strokeWidth="0.8" opacity="0.6" />
        ))}
        <text x="40" y="350" fontSize="14" fill="currentColor" textAnchor="middle"
              letterSpacing="3">COLUMN</text>
      </g>

      {/* cooling tower */}
      <g transform="translate(320,990)">
        <path d="M0,0 L40,90 L20,180 L140,180 L120,90 L160,0 Z"
              fill="none" stroke="currentColor" strokeWidth="1.5" />
        <text x="80" y="210" fontSize="14" fill="currentColor" textAnchor="middle"
              letterSpacing="3">COOLING</text>
      </g>

      {/* absorber */}
      <g transform="translate(370,1260)">
        <rect x="0" y="0" width="60" height="280" rx="14" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <text x="30" y="305" fontSize="14" fill="currentColor" textAnchor="middle"
              letterSpacing="3">ABSORBER</text>
      </g>
    </svg>
  );
}
