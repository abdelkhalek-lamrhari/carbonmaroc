"use client"

import { useId } from "react"

/**
 * Carbon Maroc brand mark — GTA VI inspired.
 * "CM" monogram filled with the sunset gradient, dark outline, a palm
 * silhouette rising out of the C. Pure SVG so it scales and recolours.
 *
 * variant="mark"   → square monogram only (favicon, avatars)
 * variant="lockup" → monogram + two-line wordmark (header, footer)
 */
export function Logo({
  variant = "lockup",
  className = "",
  wordmarkClassName = "",
}: {
  variant?: "mark" | "lockup"
  className?: string
  wordmarkClassName?: string
}) {
  const id = useId().replace(/:/g, "")
  const grad = `g${id}`

  const mark = (
    <svg viewBox="0 0 120 120" className={variant === "mark" ? className : "h-full w-auto shrink-0"} aria-hidden="true">
      <defs>
        <linearGradient id={grad} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffd23f" />
          <stop offset="0.3" stopColor="#ff8140" />
          <stop offset="0.6" stopColor="#ff2a8a" />
          <stop offset="0.85" stopColor="#9b4dff" />
          <stop offset="1" stopColor="#3fe0ff" />
        </linearGradient>
        <linearGradient id={`${grad}s`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd23f" />
          <stop offset="1" stopColor="#ff2a8a" />
        </linearGradient>
      </defs>
      {/* tile */}
      <rect x="4" y="4" width="112" height="112" rx="24" fill="#0b0820" />
      <rect x="4" y="4" width="112" height="112" rx="24" fill="none" stroke={`url(#${grad})`} strokeWidth="4" />
      {/* sun */}
      <circle cx="84" cy="40" r="20" fill={`url(#${grad}s)`} />
      <rect x="60" y="46" width="50" height="3" fill="#0b0820" />
      <rect x="60" y="53" width="50" height="4" fill="#0b0820" />
      {/* monogram */}
      <text
        x="58"
        y="98"
        textAnchor="middle"
        fontFamily="var(--font-bebas), 'Bebas Neue', Impact, sans-serif"
        fontSize="76"
        letterSpacing="-2"
        fill={`url(#${grad})`}
        stroke="#0b0820"
        strokeWidth="2.5"
        paintOrder="stroke"
      >
        CM
      </text>
      {/* palm */}
      <g transform="translate(26 44) scale(0.9)" fill="#0b0820">
        <path d="M6 48 C2 32 2 20 8 8 L12 9 C8 20 8 32 12 48 Z" />
        <path d="M10 10 C0 6 -8 10 -12 18 C-2 12 4 12 10 14 Z" />
        <path d="M10 10 C4 0 -2 -4 -10 -2 C-2 0 4 4 10 12 Z" />
        <path d="M10 10 C12 0 18 -6 28 -6 C20 -2 16 4 12 12 Z" />
        <path d="M10 10 C20 4 30 6 36 14 C28 10 20 12 12 14 Z" />
        <path d="M10 10 C18 14 26 20 28 30 C22 22 16 18 10 16 Z" />
        <path d="M10 10 C2 14 -4 22 -4 32 C0 24 4 18 10 16 Z" />
      </g>
      <g transform="translate(26 44) scale(0.9)" fill={`url(#${grad})`} opacity="0.95">
        <path d="M6 48 C2 32 2 20 8 8 L12 9 C8 20 8 32 12 48 Z" transform="translate(1 -1) scale(0.92)" />
        <path d="M10 10 C0 6 -8 10 -12 18 C-2 12 4 12 10 14 Z" transform="scale(0.9)" />
        <path d="M10 10 C4 0 -2 -4 -10 -2 C-2 0 4 4 10 12 Z" transform="scale(0.9)" />
        <path d="M10 10 C12 0 18 -6 28 -6 C20 -2 16 4 12 12 Z" transform="scale(0.9)" />
        <path d="M10 10 C20 4 30 6 36 14 C28 10 20 12 12 14 Z" transform="scale(0.9)" />
        <path d="M10 10 C18 14 26 20 28 30 C22 22 16 18 10 16 Z" transform="scale(0.9)" />
        <path d="M10 10 C2 14 -4 22 -4 32 C0 24 4 18 10 16 Z" transform="scale(0.9)" />
      </g>
    </svg>
  )

  if (variant === "mark") return mark

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      {mark}
      <span className={`font-display leading-[0.85] tracking-[0.08em] ${wordmarkClassName}`}>
        <span className="block text-white">CARBON</span>
        <span className="block gta-text">MAROC</span>
      </span>
    </span>
  )
}
