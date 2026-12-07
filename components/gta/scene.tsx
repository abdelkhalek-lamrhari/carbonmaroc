"use client"

import { useId } from "react"

/* ────────────────────────────────────────────────────────────
   Scene art for the Vice-Casa theme. Everything is hand-drawn SVG
   so it's crisp, tiny, and takes the gradient from CSS.
   ──────────────────────────────────────────────────────────── */

/** Big retro sun with slit stripes near its base. */
export function Sun({ className = "" }: { className?: string }) {
  const id = useId().replace(/:/g, "")
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`sun${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe36b" />
          <stop offset="0.45" stopColor="#ff8140" />
          <stop offset="1" stopColor="#ff2a8a" />
        </linearGradient>
        <radialGradient id={`halo${id}`}>
          <stop offset="0.5" stopColor="#ff8140" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ff2a8a" stopOpacity="0" />
        </radialGradient>
        <mask id={`slits${id}`}>
          <rect width="400" height="400" fill="#fff" />
          <rect x="0" y="262" width="400" height="6" fill="#000" />
          <rect x="0" y="284" width="400" height="10" fill="#000" />
          <rect x="0" y="312" width="400" height="14" fill="#000" />
          <rect x="0" y="346" width="400" height="18" fill="#000" />
        </mask>
      </defs>
      <circle cx="200" cy="200" r="200" fill={`url(#halo${id})`} />
      <circle cx="200" cy="200" r="150" fill={`url(#sun${id})`} mask={`url(#slits${id})`} />
    </svg>
  )
}

/** Row of palm silhouettes. Fills width; align to the bottom of a section. */
export function Palms({ className = "", color = "#07051a" }: { className?: string; color?: string }) {
  const id = useId().replace(/:/g, "")
  const palm = `palm${id}`
  return (
    <svg viewBox="0 0 1600 420" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden="true">
      <defs>
        <g id={palm} fill={color}>
          {/* trunk */}
          <path d="M-8 300 C-14 220 -10 140 6 60 C10 52 20 52 22 60 C12 140 10 220 10 300 Z" />
          {/* trunk rings */}
          <path d="M-6 250 l16 2 l-1 6 l-16 -2 z M-7 200 l17 2 l-1 6 l-17 -2 z M-5 150 l16 1 l-1 6 l-16 -1 z" opacity="0.6" />
          {/* fronds */}
          <path d="M12 60 C-40 40 -90 50 -130 90 C-80 70 -40 70 10 82 Z" />
          <path d="M12 60 C-20 20 -60 10 -100 20 C-60 24 -30 40 8 70 Z" />
          <path d="M12 60 C0 10 10 -30 50 -50 C30 -20 26 20 20 66 Z" />
          <path d="M12 60 C40 20 90 10 140 30 C90 30 50 44 22 70 Z" />
          <path d="M12 60 C60 50 110 70 140 110 C100 86 60 80 20 80 Z" />
          <path d="M12 60 C50 80 80 120 86 170 C70 130 46 100 14 86 Z" />
          <path d="M12 60 C-30 80 -56 120 -64 170 C-44 130 -20 100 10 86 Z" />
          {/* coconuts */}
          <circle cx="6" cy="78" r="7" />
          <circle cx="18" cy="84" r="7" />
          <circle cx="12" cy="92" r="6" />
        </g>
      </defs>
      <use href={`#${palm}`} transform="translate(120 130) scale(1.05)" />
      <use href={`#${palm}`} transform="translate(330 60) scale(1.35) scale(-1 1)" />
      <use href={`#${palm}`} transform="translate(600 170) scale(0.85)" />
      <use href={`#${palm}`} transform="translate(1040 150) scale(0.95) scale(-1 1)" />
      <use href={`#${palm}`} transform="translate(1290 40) scale(1.45)" />
      <use href={`#${palm}`} transform="translate(1500 180) scale(0.8) scale(-1 1)" />
      {/* ground */}
      <rect x="0" y="396" width="1600" height="30" fill={color} />
    </svg>
  )
}

/** Casablanca skyline silhouette: Hassan II minaret, Twin Center, blocks. */
export function Skyline({ className = "", color = "#0b0820", lit = "#ffd23f" }: { className?: string; color?: string; lit?: string }) {
  return (
    <svg viewBox="0 0 1600 300" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden="true">
      <g fill={color}>
        {/* low blocks left */}
        <rect x="0" y="210" width="140" height="90" />
        <rect x="150" y="180" width="90" height="120" />
        <rect x="250" y="230" width="120" height="70" />
        {/* Twin Center */}
        <rect x="390" y="120" width="70" height="180" />
        <rect x="470" y="120" width="70" height="180" />
        <rect x="395" y="106" width="60" height="16" />
        <rect x="475" y="106" width="60" height="16" />
        {/* mid blocks */}
        <rect x="560" y="200" width="100" height="100" />
        <rect x="670" y="170" width="60" height="130" />
        {/* Hassan II mosque */}
        <rect x="760" y="215" width="320" height="85" />
        <path d="M770 215 h300 l-10 -18 h-280 z" />
        {/* arches cutout line */}
        <rect x="860" y="60" width="54" height="160" />
        <rect x="856" y="40" width="62" height="24" />
        <rect x="868" y="18" width="38" height="24" />
        <path d="M887 18 l-12 0 c0 -12 10 -16 12 -22 c2 6 12 10 12 22 z" />
        <rect x="885" y="-18" width="4" height="22" />
        <circle cx="887" cy="-20" r="4" />
        {/* right side blocks */}
        <rect x="1100" y="190" width="80" height="110" />
        <rect x="1190" y="150" width="60" height="150" />
        <rect x="1260" y="220" width="130" height="80" />
        <rect x="1400" y="170" width="70" height="130" />
        <rect x="1480" y="235" width="120" height="65" />
      </g>
      {/* lit windows */}
      <g fill={lit} opacity="0.85">
        {Array.from({ length: 7 }).map((_, r) =>
          [400, 420, 440, 480, 500, 520].map((x) => <rect key={`${r}-${x}`} x={x} y={132 + r * 22} width="8" height="10" opacity={(r * 7 + x) % 3 === 0 ? 0.25 : 1} />),
        )}
        {Array.from({ length: 5 }).map((_, r) =>
          [1200, 1218, 1236].map((x) => <rect key={`t${r}-${x}`} x={x} y={162 + r * 24} width="7" height="10" opacity={(r + x) % 2 ? 1 : 0.3} />),
        )}
        {[170, 190, 210].map((x) => (
          <rect key={x} x={x} y="196" width="8" height="10" />
        ))}
        {[1415, 1435, 1455].map((x) => (
          <rect key={x} x={x} y="186" width="8" height="10" />
        ))}
      </g>
    </svg>
  )
}

/** Hero car: low wide coupe, wrapped in the sunset gradient. Side profile. */
export function HeroCar({ className = "" }: { className?: string }) {
  const id = useId().replace(/:/g, "")
  const body = `body${id}`
  const glass = `glass${id}`
  const rim = `rim${id}`
  return (
    <svg viewBox="0 0 1040 380" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={body} x1="0" y1="0" x2="1" y2="0.3">
          <stop offset="0" stopColor="#ffd23f" />
          <stop offset="0.28" stopColor="#ff8140" />
          <stop offset="0.58" stopColor="#ff2a8a" />
          <stop offset="0.86" stopColor="#9b4dff" />
          <stop offset="1" stopColor="#3fe0ff" />
        </linearGradient>
        <linearGradient id={glass} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bff6ff" stopOpacity="0.95" />
          <stop offset="0.5" stopColor="#3fe0ff" stopOpacity="0.6" />
          <stop offset="1" stopColor="#0b0820" stopOpacity="0.9" />
        </linearGradient>
        <radialGradient id={rim}>
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.35" stopColor="#d9d6e6" />
          <stop offset="0.6" stopColor="#8f8aa8" />
          <stop offset="1" stopColor="#2a2640" />
        </radialGradient>
      </defs>

      {/* ground shadow */}
      <ellipse cx="520" cy="330" rx="470" ry="22" fill="#000" opacity="0.5" />

      {/* body */}
      <path
        d="M60 262 L138 262 A72 72 0 0 1 282 262 L718 262 A72 72 0 0 1 862 262 L940 262 C975 262 985 235 975 205 C970 185 950 178 905 174 L850 170 C800 125 735 95 650 90 L520 90 C440 90 370 110 305 158 L150 180 C95 188 55 205 45 230 C40 245 45 258 60 262 Z"
        fill={`url(#${body})`}
        stroke="#0b0820"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      {/* roof highlight */}
      <path d="M330 150 C390 112 450 100 520 100 L640 100 C700 104 740 118 790 150" fill="none" stroke="#fff" strokeWidth="4" opacity="0.55" strokeLinecap="round" />
      {/* belt line reflection */}
      <path d="M120 206 C300 186 640 180 900 190" fill="none" stroke="#fff" strokeWidth="3" opacity="0.35" strokeLinecap="round" />
      {/* side skirt */}
      <path d="M290 250 L710 250 L706 262 L294 262 Z" fill="#0b0820" />

      {/* windows */}
      <path d="M325 158 C380 118 440 104 520 104 L560 104 L560 162 Z" fill={`url(#${glass})`} stroke="#0b0820" strokeWidth="5" strokeLinejoin="round" />
      <path d="M582 104 L645 104 C700 108 740 124 790 164 L582 164 Z" fill={`url(#${glass})`} stroke="#0b0820" strokeWidth="5" strokeLinejoin="round" />
      {/* door seam + handle */}
      <path d="M570 168 L574 250" stroke="#0b0820" strokeWidth="4" />
      <rect x="600" y="192" width="38" height="8" rx="4" fill="#0b0820" />
      {/* mirror */}
      <path d="M312 160 l-22 -4 l-6 10 l8 10 l22 -2 z" fill="#0b0820" />

      {/* headlight */}
      <path d="M52 236 L120 214 L124 236 L58 250 Z" fill="#fff" stroke="#0b0820" strokeWidth="4" strokeLinejoin="round" />
      <path d="M62 240 L112 224" stroke="#3fe0ff" strokeWidth="4" strokeLinecap="round" />
      {/* taillight */}
      <path d="M925 194 L972 206 L968 230 L924 222 Z" fill="#ff2a5a" stroke="#0b0820" strokeWidth="4" strokeLinejoin="round" />
      <path d="M932 206 L962 213" stroke="#ffd0dc" strokeWidth="3" strokeLinecap="round" />
      {/* spoiler lip */}
      <path d="M850 168 L915 170 L918 160 L852 158 Z" fill="#0b0820" />
      {/* front splitter */}
      <path d="M40 262 L300 262 L296 274 L44 274 Z" fill="#0b0820" />
      <path d="M700 262 L960 262 L956 274 L704 274 Z" fill="#0b0820" />

      {/* wheels */}
      {[210, 790].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="262" r="70" fill="#0b0820" />
          <circle cx={cx} cy="262" r="46" fill={`url(#${rim})`} stroke="#0b0820" strokeWidth="3" />
          {Array.from({ length: 5 }).map((_, i) => (
            <path
              key={i}
              d="M0 -6 L0 -38 L10 -38 L4 -6 Z"
              fill="#2a2640"
              transform={`translate(${cx} 262) rotate(${i * 72})`}
            />
          ))}
          <circle cx={cx} cy="262" r="9" fill="#0b0820" />
          <circle cx={cx} cy="262" r="4" fill="#ff2a8a" />
        </g>
      ))}
    </svg>
  )
}

/** Fixed film-grain overlay for the whole page. */
export function Grain() {
  return <div className="grain" aria-hidden="true" />
}
