"use client"

import { forwardRef, type Ref } from "react"
import type { FinishKey } from "./store"

/* ────────────────────────────────────────────────────────────────
   The player's car. A <g> so it can live inside the stage SVG, with
   six wrap finishes defined as paints. Wheels get refs so the stage
   can spin them without React.
   Native size: 1040 × 380, wheels on y=262 (+70 radius → ground at 332).
   ──────────────────────────────────────────────────────────────── */

export const CAR_W = 1040
export const CAR_GROUND = 332

export const FINISH_SWATCH: Record<FinishKey, string> = {
  mat: "linear-gradient(180deg,#2a2a32,#15151b)",
  satin: "linear-gradient(180deg,#b9bec9,#6b7079 60%,#8a8f99)",
  gloss: "linear-gradient(180deg,#ff5a6e,#b3081f 55%,#6e0a16)",
  chrome: "linear-gradient(180deg,#ffffff,#9aa0ad 45%,#ffffff 55%,#5c6270)",
  carbon: "repeating-linear-gradient(45deg,#2b2b33 0 3px,#15151a 3px 6px)",
  vice: "linear-gradient(100deg,#ffd23f,#ff8140 30%,#ff2a8a 60%,#9b4dff 85%,#3fe0ff)",
}

export function FinishDefs({ id }: { id: string }) {
  return (
    <defs>
      {/* mat: flat, almost no sheen */}
      <linearGradient id={`${id}-mat`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2e2e37" />
        <stop offset="1" stopColor="#141419" />
      </linearGradient>
      {/* satin: soft directional sheen */}
      <linearGradient id={`${id}-satin`} x1="0" y1="0" x2="0.3" y2="1">
        <stop offset="0" stopColor="#c9ced8" />
        <stop offset="0.45" stopColor="#6e737d" />
        <stop offset="0.6" stopColor="#8f949e" />
        <stop offset="1" stopColor="#4c505a" />
      </linearGradient>
      {/* gloss: candy red with hot specular */}
      <linearGradient id={`${id}-gloss`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ff6b7d" />
        <stop offset="0.35" stopColor="#c50b24" />
        <stop offset="0.5" stopColor="#8f0a1b" />
        <stop offset="0.52" stopColor="#ff8c99" />
        <stop offset="0.6" stopColor="#a10c1f" />
        <stop offset="1" stopColor="#4f0810" />
      </linearGradient>
      {/* chrome: mirror bands */}
      <linearGradient id={`${id}-chrome`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="0.3" stopColor="#c7ccd8" />
        <stop offset="0.48" stopColor="#5f6675" />
        <stop offset="0.52" stopColor="#ffffff" />
        <stop offset="0.7" stopColor="#9aa1b0" />
        <stop offset="1" stopColor="#3c4250" />
      </linearGradient>
      {/* carbon: weave pattern under a sheen */}
      <pattern id={`${id}-carbonweave`} width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="12" height="12" fill="#17171c" />
        <rect width="6" height="6" fill="#2b2b33" />
        <rect x="6" y="6" width="6" height="6" fill="#2b2b33" />
      </pattern>
      <linearGradient id={`${id}-carbonsheen`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
        <stop offset="0.5" stopColor="#fff" stopOpacity="0.02" />
        <stop offset="1" stopColor="#000" stopOpacity="0.35" />
      </linearGradient>
      {/* vice: the sunset gradient */}
      <linearGradient id={`${id}-vice`} x1="0" y1="0" x2="1" y2="0.3">
        <stop offset="0" stopColor="#ffd23f" />
        <stop offset="0.28" stopColor="#ff8140" />
        <stop offset="0.58" stopColor="#ff2a8a" />
        <stop offset="0.86" stopColor="#9b4dff" />
        <stop offset="1" stopColor="#3fe0ff" />
      </linearGradient>
      <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#dff8ff" stopOpacity="0.9" />
        <stop offset="0.5" stopColor="#4fd5ff" stopOpacity="0.55" />
        <stop offset="1" stopColor="#06041a" stopOpacity="0.95" />
      </linearGradient>
      <radialGradient id={`${id}-rim`}>
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="0.35" stopColor="#d9d6e6" />
        <stop offset="0.6" stopColor="#8f8aa8" />
        <stop offset="1" stopColor="#2a2640" />
      </radialGradient>
      <radialGradient id={`${id}-beam`} cx="0" cy="0.5" r="1">
        <stop offset="0" stopColor="#fff7c9" stopOpacity="0.55" />
        <stop offset="1" stopColor="#fff7c9" stopOpacity="0" />
      </radialGradient>
    </defs>
  )
}

const BODY =
  "M60 262 L138 262 A72 72 0 0 1 282 262 L718 262 A72 72 0 0 1 862 262 L940 262 C975 262 985 235 975 205 C970 185 950 178 905 174 L850 170 C800 125 735 95 650 90 L520 90 C440 90 370 110 305 158 L150 180 C95 188 55 205 45 230 C40 245 45 258 60 262 Z"

export interface CarArtProps {
  id: string
  finish: FinishKey
  lightsOn?: boolean
  wheelFrontRef?: Ref<SVGGElement>
  wheelRearRef?: Ref<SVGGElement>
}

/** Car artwork as a <g>. Place with transform; native size CAR_W × 380. */
export const CarArt = forwardRef<SVGGElement, CarArtProps>(function CarArt(
  { id, finish, lightsOn = false, wheelFrontRef, wheelRearRef },
  ref,
) {
  const paint = finish === "carbon" ? `url(#${id}-carbonweave)` : `url(#${id}-${finish})`
  const outline = "#06041a"
  return (
    <g ref={ref}>
      <FinishDefs id={id} />

      {/* headlight beam (night only) */}
      <path d="M50 230 L-520 60 L-520 420 L50 262 Z" fill={`url(#${id}-beam)`} style={{ opacity: lightsOn ? 1 : 0, transition: "opacity .4s" }} />

      {/* shadow */}
      <ellipse cx="520" cy="334" rx="480" ry="18" fill="#000" opacity="0.45" />

      {/* body */}
      <path d={BODY} fill={paint} stroke={outline} strokeWidth="6" strokeLinejoin="round" />
      {finish === "carbon" && <path d={BODY} fill={`url(#${id}-carbonsheen)`} />}
      {finish === "mat" && <path d="M330 150 C390 112 450 100 520 100 L640 100 C700 104 740 118 790 150" fill="none" stroke="#fff" strokeWidth="3" opacity="0.12" strokeLinecap="round" />}
      {finish !== "mat" && (
        <>
          <path d="M330 150 C390 112 450 100 520 100 L640 100 C700 104 740 118 790 150" fill="none" stroke="#fff" strokeWidth="4" opacity="0.6" strokeLinecap="round" />
          <path d="M120 206 C300 186 640 180 900 190" fill="none" stroke="#fff" strokeWidth="3" opacity="0.3" strokeLinecap="round" />
        </>
      )}
      <path d="M290 250 L710 250 L706 262 L294 262 Z" fill={outline} />

      {/* glass */}
      <path d="M325 158 C380 118 440 104 520 104 L560 104 L560 162 Z" fill={`url(#${id}-glass)`} stroke={outline} strokeWidth="5" strokeLinejoin="round" />
      <path d="M582 104 L645 104 C700 108 740 124 790 164 L582 164 Z" fill={`url(#${id}-glass)`} stroke={outline} strokeWidth="5" strokeLinejoin="round" />
      <path d="M570 168 L574 250" stroke={outline} strokeWidth="4" />
      <rect x="600" y="192" width="38" height="8" rx="4" fill={outline} />
      <path d="M312 160 l-22 -4 l-6 10 l8 10 l22 -2 z" fill={outline} />

      {/* lights */}
      <path d="M52 236 L120 214 L124 236 L58 250 Z" fill={lightsOn ? "#fff9d6" : "#e8eef5"} stroke={outline} strokeWidth="4" strokeLinejoin="round" />
      <path d="M62 240 L112 224" stroke="#3fe0ff" strokeWidth="4" strokeLinecap="round" />
      <path d="M925 194 L972 206 L968 230 L924 222 Z" fill={lightsOn ? "#ff2a4a" : "#c9203a"} stroke={outline} strokeWidth="4" strokeLinejoin="round" />
      {lightsOn && <path d="M925 194 L972 206 L968 230 L924 222 Z" fill="#ff2a4a" opacity="0.6" style={{ filter: "blur(8px)" }} />}
      <path d="M850 168 L915 170 L918 160 L852 158 Z" fill={outline} />
      <path d="M40 262 L300 262 L296 274 L44 274 Z" fill={outline} />
      <path d="M700 262 L960 262 L956 274 L704 274 Z" fill={outline} />

      {/* wheels */}
      {[
        [210, wheelFrontRef],
        [790, wheelRearRef],
      ].map(([cx, r]) => (
        <g key={String(cx)}>
          <circle cx={cx as number} cy="262" r="70" fill={outline} />
          <g ref={r as Ref<SVGGElement>} style={{ transformOrigin: `${cx}px 262px` }}>
            <circle cx={cx as number} cy="262" r="46" fill={`url(#${id}-rim)`} stroke={outline} strokeWidth="3" />
            {Array.from({ length: 5 }).map((_, i) => (
              <path key={i} d="M0 -6 L0 -38 L10 -38 L4 -6 Z" fill="#2a2640" transform={`translate(${cx} 262) rotate(${i * 72})`} />
            ))}
            <circle cx={cx as number} cy="262" r="9" fill={outline} />
            <circle cx={cx as number} cy="262" r="4" fill="#ff2a8a" />
          </g>
        </g>
      ))}
    </g>
  )
})

/** Standalone car for previews / boot art. */
export function CarSvg({ finish, id, className = "", lightsOn = false }: { finish: FinishKey; id: string; className?: string; lightsOn?: boolean }) {
  return (
    <svg viewBox="-40 60 1120 300" className={className} aria-hidden="true">
      <CarArt id={id} finish={finish} lightsOn={lightsOn} />
    </svg>
  )
}
