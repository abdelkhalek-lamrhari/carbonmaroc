"use client"

import { useEffect, useMemo, useRef } from "react"
import { useLanguage } from "@/lib/i18n/language-context"
import { CarArt, CAR_W, CAR_GROUND } from "./car"
import {
  PALETTES, VB, HORIZON, ROAD_TOP, SECTIONS, carX, viewBox, locationWorldX, rng,
  useGame, useGameState, type Motion,
} from "./store"

/* ────────────────────────────────────────────────────────────────
   The world. One fixed SVG. Layers are <pattern>s whose transform is
   driven every frame from the motion store (no React per frame).
   Depths: far 0.12 · mid 0.32 · palms 0.6 · near/locations 1.0
   ──────────────────────────────────────────────────────────────── */

const DEPTH = { far: 0.12, mid: 0.32, palm: 0.6, near: 1 }
const FAR_W = 1600
const MID_W = 1500
const PALM_W = 1100
const NEAR_W = 700
const DASH_W = 180

export function Stage() {
  const { motion, store } = useGame()
  const state = useGameState()
  const { d } = useLanguage()
  const pal = PALETTES[state.time]
  const portrait = motion.portrait
  const vb = viewBox(portrait)
  const cx = carX(portrait)
  const CAR_SCALE = portrait ? 0.42 : 0.5

  // refs mutated per frame
  const farRef = useRef<SVGPatternElement>(null)
  const midRef = useRef<SVGPatternElement>(null)
  const palmRef = useRef<SVGPatternElement>(null)
  const nearRef = useRef<SVGPatternElement>(null)
  const dashRef = useRef<SVGPatternElement>(null)
  const carRef = useRef<SVGGElement>(null)
  const wfRef = useRef<SVGGElement>(null)
  const wrRef = useRef<SVGGElement>(null)
  const locRefs = useRef<(SVGGElement | null)[]>([])
  const doorRef = useRef<SVGRectElement>(null)
  const sunRef = useRef<SVGGElement>(null)

  // stable randomness for this visit
  const stars = useMemo(() => {
    const r = rng(state.seed || 1)
    return Array.from({ length: 90 }, () => ({ x: r() * VB.w, y: r() * HORIZON * 0.8, s: 0.6 + r() * 1.6, o: 0.4 + r() * 0.6 }))
  }, [state.seed])

  useEffect(() => {
    let wheelDeg = 0
    const r = 70 * CAR_SCALE
    const unsub = motion.subscribe((m: Motion) => {
      const wx = m.worldX
      farRef.current?.setAttribute("patternTransform", `translate(${-((wx * DEPTH.far) % FAR_W)} 0)`)
      midRef.current?.setAttribute("patternTransform", `translate(${-((wx * DEPTH.mid) % MID_W)} 0)`)
      palmRef.current?.setAttribute("patternTransform", `translate(${-((wx * DEPTH.palm) % PALM_W)} 0)`)
      nearRef.current?.setAttribute("patternTransform", `translate(${-((wx * DEPTH.near) % NEAR_W)} 0)`)
      dashRef.current?.setAttribute("patternTransform", `translate(${-((wx * DEPTH.near) % DASH_W)} 0)`)
      sunRef.current?.setAttribute("transform", `translate(${-(wx * 0.02)} 0)`)

      // wheels + body dynamics
      wheelDeg = (wheelDeg + (m.velocity / (2 * Math.PI * r)) * 360) % 360
      const spin = `rotate(${wheelDeg}deg)`
      if (wfRef.current) wfRef.current.style.transform = spin
      if (wrRef.current) wrRef.current.style.transform = spin
      const tilt = Math.max(-2.5, Math.min(2.5, -m.velocity * 0.06))
      const bob = Math.sin(m.t * 9) * Math.min(2, Math.abs(m.velocity) * 0.08)
      carRef.current?.setAttribute("transform", `translate(${cx - (CAR_W * CAR_SCALE) / 2} ${ROAD_TOP + 10 - CAR_GROUND * CAR_SCALE + bob}) rotate(${tilt} ${(CAR_W * CAR_SCALE) / 2} ${CAR_GROUND * CAR_SCALE}) scale(${CAR_SCALE})`)

      // locations
      for (let i = 1; i < SECTIONS.length; i++) {
        const g = locRefs.current[i]
        if (!g) continue
        const x = locationWorldX(i, m.vh, m.portrait) - wx
        const visible = x > vb.x - 900 && x < vb.x + vb.w + 900
        g.style.display = visible ? "" : "none"
        if (visible) g.setAttribute("transform", `translate(${x} 0)`)
        if (i === 1 && doorRef.current) {
          const dist = Math.abs(x - cx)
          const open = Math.max(0, Math.min(1, 1 - (dist - 260) / 420))
          doorRef.current.setAttribute("height", String(210 * (1 - open * 0.92)))
        }
      }
    })
    return () => {
      unsub()
    }
  }, [motion, cx, vb.x, vb.w, CAR_SCALE])

  const lit = pal.lights === 1
  const vars = {
    "--sky-top": pal.skyTop, "--sky-mid": pal.skyMid, "--sky-bot": pal.skyBot, "--haze": pal.haze,
    "--far": pal.far, "--mid": pal.mid, "--near": pal.near, "--road": pal.road, "--lane": pal.lane,
    "--lit": pal.windowLit, "--lights": pal.lights, "--stars": pal.stars,
  } as React.CSSProperties

  const L = d.game.locations

  return (
    <div className="stage" aria-hidden="true">
      <svg
        viewBox={`${vb.x} 0 ${vb.w} ${VB.h}`}
        preserveAspectRatio="xMidYMax slice"
        className="h-full w-full"
        style={{ ...vars, transition: "--sky-top .8s" }}
      >
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: "var(--sky-top)", transition: "stop-color 1.2s" }} />
            <stop offset="0.55" style={{ stopColor: "var(--sky-mid)", transition: "stop-color 1.2s" }} />
            <stop offset="1" style={{ stopColor: "var(--sky-bot)", transition: "stop-color 1.2s" }} />
          </linearGradient>
          <radialGradient id="sunhalo">
            <stop offset="0.3" style={{ stopColor: "var(--haze)" }} stopOpacity="0.6" />
            <stop offset="1" style={{ stopColor: "var(--haze)" }} stopOpacity="0" />
          </radialGradient>
          <linearGradient id="sunfill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff2b0" />
            <stop offset="1" stopColor={pal.moon ? "#c9ccff" : "#ff7a4a"} />
          </linearGradient>
          <radialGradient id="lamp">
            <stop offset="0" stopColor="#ffe9a8" stopOpacity="0.55" />
            <stop offset="1" stopColor="#ffe9a8" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="neon-pink" x1="0" x2="1">
            <stop offset="0" stopColor="#ff2a8a" />
            <stop offset="1" stopColor="#9b4dff" />
          </linearGradient>
          <linearGradient id="neon-warm" x1="0" x2="1">
            <stop offset="0" stopColor="#ffd23f" />
            <stop offset="1" stopColor="#ff2a8a" />
          </linearGradient>
          <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="6" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* FAR: Casablanca skyline */}
          <pattern id="far" ref={farRef} width={FAR_W} height={VB.h} patternUnits="userSpaceOnUse">
            <g fill="var(--far)">
              <rect x="0" y="560" width="140" height="140" />
              <rect x="150" y="520" width="90" height="180" />
              <rect x="250" y="580" width="120" height="120" />
              <rect x="390" y="440" width="70" height="260" />
              <rect x="470" y="440" width="70" height="260" />
              <rect x="395" y="426" width="60" height="16" />
              <rect x="475" y="426" width="60" height="16" />
              <rect x="560" y="540" width="100" height="160" />
              <rect x="670" y="500" width="60" height="200" />
              <rect x="760" y="560" width="320" height="140" />
              <path d="M770 560 h300 l-10 -18 h-280 z" />
              <rect x="860" y="380" width="54" height="190" />
              <rect x="856" y="360" width="62" height="24" />
              <rect x="868" y="338" width="38" height="24" />
              <path d="M887 338 l-12 0 c0 -12 10 -16 12 -22 c2 6 12 10 12 22 z" />
              <rect x="885" y="300" width="4" height="22" />
              <rect x="1100" y="530" width="80" height="170" />
              <rect x="1190" y="490" width="60" height="210" />
              <rect x="1260" y="570" width="130" height="130" />
              <rect x="1400" y="510" width="70" height="190" />
              <rect x="1480" y="590" width="120" height="110" />
            </g>
            <g fill="var(--lit)" style={{ opacity: "calc(var(--lights) * 0.9)" }}>
              {Array.from({ length: 8 }).map((_, r) =>
                [400, 420, 440, 480, 500, 520].map((x) => (
                  <rect key={`${r}-${x}`} x={x} y={452 + r * 24} width="8" height="10" opacity={(r * 7 + x) % 3 === 0 ? 0.2 : 1} />
                )),
              )}
              {Array.from({ length: 6 }).map((_, r) =>
                [1200, 1218, 1236].map((x) => <rect key={`t${r}-${x}`} x={x} y={502 + r * 26} width="7" height="10" opacity={(r + x) % 2 ? 1 : 0.3} />),
              )}
            </g>
          </pattern>

          {/* MID: street-front buildings + billboard */}
          <pattern id="mid" ref={midRef} width={MID_W} height={VB.h} patternUnits="userSpaceOnUse">
            <g fill="var(--mid)">
              <rect x="0" y="470" width="260" height="230" />
              <rect x="300" y="420" width="180" height="280" />
              <rect x="520" y="500" width="300" height="200" />
              <rect x="860" y="380" width="160" height="320" />
              <rect x="1060" y="460" width="220" height="240" />
              <rect x="1320" y="520" width="180" height="180" />
              {/* rooftop details */}
              <rect x="330" y="400" width="30" height="20" />
              <rect x="900" y="350" width="80" height="30" />
              <rect x="1100" y="440" width="40" height="20" />
            </g>
            {/* windows */}
            <g fill="var(--lit)" style={{ opacity: "calc(0.15 + var(--lights) * 0.8)" }}>
              {Array.from({ length: 5 }).map((_, r) =>
                [320, 350, 380, 410, 440].map((x) => <rect key={`a${r}-${x}`} x={x} y={445 + r * 46} width="16" height="22" rx="2" opacity={(r * 3 + x) % 4 === 0 ? 0.25 : 1} />),
              )}
              {Array.from({ length: 6 }).map((_, r) =>
                [880, 912, 944, 976].map((x) => <rect key={`b${r}-${x}`} x={x} y={400 + r * 46} width="18" height="24" rx="2" opacity={(r + x) % 3 === 0 ? 0.3 : 1} />),
              )}
              {Array.from({ length: 4 }).map((_, r) =>
                [1090, 1130, 1170, 1210].map((x) => <rect key={`c${r}-${x}`} x={x} y={485 + r * 48} width="20" height="22" rx="2" opacity={(r * 5 + x) % 3 === 0 ? 0.3 : 1} />),
              )}
            </g>
            {/* billboard (random art per visit) */}
            <g transform="translate(540 400)">
              <rect x="0" y="0" width="260" height="110" rx="6" fill="#06041a" stroke="#1d1740" strokeWidth="4" />
              <rect x="120" y="110" width="20" height="90" fill="var(--mid)" />
              {state.billboard === 0 && (
                <g>
                  <rect x="6" y="6" width="248" height="98" rx="3" fill="url(#neon-pink)" />
                  <text x="130" y="68" textAnchor="middle" fontFamily="var(--font-archivo), sans-serif" fontWeight="900" fontSize="40" fill="#fff" fontStyle="italic">WRAP IT</text>
                </g>
              )}
              {state.billboard === 1 && (
                <g>
                  <rect x="6" y="6" width="248" height="98" rx="3" fill="#ffd23f" />
                  <text x="130" y="50" textAnchor="middle" fontFamily="var(--font-pirata), serif" fontSize="44" fill="#06041a">Casa Blanca</text>
                  <text x="130" y="86" textAnchor="middle" fontFamily="var(--font-archivo), sans-serif" fontWeight="700" fontSize="18" fill="#06041a" letterSpacing="4">CARBON MAROC</text>
                </g>
              )}
              {state.billboard === 2 && (
                <g>
                  <rect x="6" y="6" width="248" height="98" rx="3" fill="#3fe0ff" />
                  <text x="130" y="50" textAnchor="middle" fontFamily="var(--font-archivo), sans-serif" fontWeight="900" fontSize="30" fill="#06041a">PPF · CHROME</text>
                  <text x="130" y="86" textAnchor="middle" fontFamily="var(--font-archivo), sans-serif" fontWeight="900" fontSize="30" fill="#ff2a8a">CÉRAMIQUE</text>
                </g>
              )}
            </g>
          </pattern>

          {/* PALMS */}
          <pattern id="palms" ref={palmRef} width={PALM_W} height={VB.h} patternUnits="userSpaceOnUse">
            <g fill="var(--near)">
              <Palm x={120} y={HORIZON} s={1.05} />
              <Palm x={520} y={HORIZON} s={0.85} flip />
              <Palm x={900} y={HORIZON} s={1.25} />
            </g>
          </pattern>

          {/* NEAR: sidewalk, lamp posts */}
          <pattern id="near" ref={nearRef} width={NEAR_W} height={VB.h} patternUnits="userSpaceOnUse">
            {/* lamp */}
            <g>
              <rect x="80" y="520" width="8" height={HORIZON - 520} fill="var(--near)" />
              <path d="M84 520 q0 -40 40 -40 h20" stroke="var(--near)" strokeWidth="8" fill="none" />
              <rect x="138" y="472" width="30" height="14" rx="3" fill="var(--near)" />
              <circle cx="153" cy="486" r="90" fill="url(#lamp)" style={{ opacity: "var(--lights)" }} />
              <rect x="140" y="480" width="26" height="6" fill="#ffe9a8" style={{ opacity: "var(--lights)" }} />
            </g>
            {/* bollards */}
            <rect x="330" y="662" width="10" height="28" rx="3" fill="var(--near)" />
            <rect x="420" y="662" width="10" height="28" rx="3" fill="var(--near)" />
            {/* sidewalk slabs */}
            <rect x="0" y={HORIZON} width={NEAR_W} height={ROAD_TOP - HORIZON} fill="var(--near)" />
            <rect x="0" y={HORIZON} width={NEAR_W} height="4" fill="#fff" opacity="0.12" />
            <rect x="349" y={HORIZON} width="2" height={ROAD_TOP - HORIZON} fill="#fff" opacity="0.08" />
          </pattern>
          <pattern id="dash" ref={dashRef} width={DASH_W} height="12" patternUnits="userSpaceOnUse">
            <rect x="0" y="0" width="90" height="8" rx="2" fill="var(--lane)" opacity="0.75" />
          </pattern>
        </defs>

        {/* sky */}
        <rect x={vb.x - 100} y="0" width={vb.w + 200} height={VB.h} fill="url(#sky)" />
        <g style={{ opacity: "var(--stars)", transition: "opacity 1s" }} fill="#fff">
          {stars.map((s, i) => (
            <circle key={i} cx={s.x} cy={s.y} r={s.s} opacity={s.o} />
          ))}
        </g>
        {/* sun / moon */}
        <g ref={sunRef}>
          <g transform={`translate(${vb.x + vb.w * pal.sunX} ${HORIZON * pal.sunY})`} style={{ transition: "transform 1.2s" }}>
            <circle r={pal.sunR * 2.4} fill="url(#sunhalo)" />
            <circle r={pal.sunR} fill="url(#sunfill)" />
            {!pal.moon && (
              <g fill="var(--sky-bot)">
                <rect x={-pal.sunR} y={pal.sunR * 0.45} width={pal.sunR * 2} height={pal.sunR * 0.06} />
                <rect x={-pal.sunR} y={pal.sunR * 0.62} width={pal.sunR * 2} height={pal.sunR * 0.09} />
                <rect x={-pal.sunR} y={pal.sunR * 0.82} width={pal.sunR * 2} height={pal.sunR * 0.12} />
              </g>
            )}
            {pal.moon && (
              <g fill="#aeb4e8" opacity="0.5">
                <circle cx={-14} cy={-10} r={8} />
                <circle cx={12} cy={8} r={6} />
                <circle cx={-4} cy={16} r={4} />
              </g>
            )}
          </g>
        </g>

        {/* city layers */}
        <rect x={vb.x - 100} y="0" width={vb.w + 200} height={VB.h} fill="url(#far)" />
        <rect x={vb.x - 100} y="0" width={vb.w + 200} height={VB.h} fill="url(#mid)" />
        <rect x={vb.x - 100} y="0" width={vb.w + 200} height={VB.h} fill="url(#palms)" />

        {/* locations (near layer) */}
        <g>
          <g ref={(el) => { locRefs.current[1] = el }} style={{ display: "none" }}>
            <ModShop label={L.modshop} doorRef={doorRef} lit={lit} />
          </g>
          <g ref={(el) => { locRefs.current[2] = el }} style={{ display: "none" }}>
            <Showroom label={L.showroom} lit={lit} finish={state.finish} />
          </g>
          <g ref={(el) => { locRefs.current[3] = el }} style={{ display: "none" }}>
            <Crew label={L.crew} lit={lit} />
          </g>
          <g ref={(el) => { locRefs.current[4] = el }} style={{ display: "none" }}>
            <PhoneBooth label={L.phone} lit={lit} />
          </g>
        </g>

        {/* near: sidewalk + lamps */}
        <rect x={vb.x - 100} y="0" width={vb.w + 200} height={VB.h} fill="url(#near)" />

        {/* road */}
        <rect x={vb.x - 100} y={ROAD_TOP} width={vb.w + 200} height={VB.h - ROAD_TOP} fill="var(--road)" />
        <rect x={vb.x - 100} y={ROAD_TOP} width={vb.w + 200} height="3" fill="#fff" opacity="0.1" />
        <rect x={vb.x - 100} y={ROAD_TOP + 92} width={vb.w + 200} height="12" fill="url(#dash)" />

        {/* car */}
        <g ref={carRef}>
          <CarArt id="player" finish={state.finish} lightsOn={lit} wheelFrontRef={wfRef} wheelRearRef={wrRef} />
        </g>

        {/* ambient tint */}
        <rect x={vb.x - 100} y="0" width={vb.w + 200} height={VB.h} fill={pal.ambient} style={{ transition: "fill 1.2s" }} />
      </svg>
      <div className="stage-vignette" />
    </div>
  )
}

/* ── scenery pieces ─────────────────────────────────────────── */

function Palm({ x, y, s, flip }: { x: number; y: number; s: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-8 0 C-14 -80 -10 -160 6 -240 C10 -248 20 -248 22 -240 C12 -160 10 -80 10 0 Z" />
      <g transform="translate(12 -240)">
        <path d="M0 0 C-52 -20 -102 -10 -142 30 C-92 10 -52 10 -2 22 Z" />
        <path d="M0 0 C-32 -40 -72 -50 -112 -40 C-72 -36 -42 -20 -4 10 Z" />
        <path d="M0 0 C-12 -50 -2 -90 38 -110 C18 -80 14 -40 8 6 Z" />
        <path d="M0 0 C28 -40 78 -50 128 -30 C78 -30 38 -16 10 10 Z" />
        <path d="M0 0 C48 -10 98 10 128 50 C88 26 48 20 8 20 Z" />
        <path d="M0 0 C38 20 68 60 74 110 C58 70 34 40 2 26 Z" />
        <path d="M0 0 C-42 20 -68 60 -76 110 C-56 70 -32 40 -2 26 Z" />
        <circle cx="-6" cy="18" r="7" />
        <circle cx="6" cy="24" r="7" />
      </g>
    </g>
  )
}

function Sign({ text, x, y, w, grad = "neon-warm", lit }: { text: string; x: number; y: number; w: number; grad?: string; lit: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-w / 2} y="-26" width={w} height="52" rx="8" fill="#06041a" stroke={`url(#${grad})`} strokeWidth="4" filter={lit ? "url(#glow)" : undefined} />
      <text
        x="0" y="10" textAnchor="middle"
        fontFamily="var(--font-archivo), sans-serif" fontWeight="900" fontStyle="italic" fontSize="30" letterSpacing="2"
        fill={`url(#${grad})`} filter={lit ? "url(#glow)" : undefined}
      >
        {text}
      </text>
    </g>
  )
}

function ModShop({ label, doorRef, lit }: { label: string; doorRef: React.RefObject<SVGRectElement | null>; lit: boolean }) {
  return (
    <g>
      {/* building */}
      <rect x="-340" y="430" width="680" height={HORIZON - 430} fill="var(--near)" />
      <rect x="-340" y="430" width="680" height="16" fill="#1a1436" />
      {/* garage opening */}
      <rect x="-250" y="480" width="360" height="210" fill="#0b0820" />
      <g fill="var(--lit)" style={{ opacity: "calc(0.25 + var(--lights) * 0.6)" }}>
        <rect x="-250" y="480" width="360" height="210" opacity="0.15" />
        {/* tool wall + lift inside */}
        <rect x="-230" y="520" width="90" height="60" rx="4" opacity="0.4" />
        <rect x="-110" y="560" width="200" height="12" rx="2" opacity="0.5" />
        <rect x="-60" y="572" width="20" height="100" opacity="0.35" />
        <rect x="20" y="572" width="20" height="100" opacity="0.35" />
      </g>
      {/* roll-up door (height animated) */}
      <rect ref={doorRef} x="-250" y="480" width="360" height="210" fill="#2b2355" />
      <g stroke="#1a1436" strokeWidth="3">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line key={i} x1="-250" x2="110" y1={480 + i * 35} y2={480 + i * 35} />
        ))}
      </g>
      {/* side window */}
      <rect x="160" y="500" width="120" height="90" rx="6" fill="var(--lit)" style={{ opacity: "calc(0.2 + var(--lights) * 0.7)" }} />
      <Sign text={label} x={-70} y={458} w={360} lit={lit} />
      {/* tyres stack */}
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={-300} cy={HORIZON - 14 - i * 22} r="14" fill="#06041a" stroke="#2a2640" strokeWidth="5" />
      ))}
    </g>
  )
}

function Showroom({ label, lit, finish }: { label: string; lit: boolean; finish: string }) {
  return (
    <g>
      <rect x="-380" y="400" width="760" height={HORIZON - 400} fill="var(--near)" />
      {/* glass façade */}
      <rect x="-350" y="440" width="700" height="250" rx="4" fill="#0b0820" />
      <rect x="-350" y="440" width="700" height="250" rx="4" fill="var(--lit)" style={{ opacity: "calc(0.08 + var(--lights) * 0.22)" }} />
      <g stroke="#2b2355" strokeWidth="4">
        <line x1="-120" x2="-120" y1="440" y2="690" />
        <line x1="120" x2="120" y1="440" y2="690" />
        <line x1="-350" x2="350" y1="560" y2="560" />
      </g>
      {/* two display cars inside */}
      <g transform="translate(-300 560) scale(0.22)">
        <CarArt id="show-a" finish="chrome" />
      </g>
      <g transform="translate(40 560) scale(0.22)">
        <CarArt id="show-b" finish={finish === "gloss" ? "vice" : "gloss"} />
      </g>
      {/* spotlights */}
      <g fill="#fff" style={{ opacity: "calc(var(--lights) * 0.12)" }}>
        <path d="M-240 440 L-330 690 L-130 690 Z" />
        <path d="M100 440 L10 690 L210 690 Z" />
      </g>
      <Sign text={label} x={0} y={428} w={340} grad="neon-pink" lit={lit} />
    </g>
  )
}

function Crew({ label, lit }: { label: string; lit: boolean }) {
  return (
    <g>
      <rect x="-300" y="380" width="600" height={HORIZON - 380} fill="var(--near)" />
      <rect x="-300" y="380" width="600" height="14" fill="#1a1436" />
      {/* arches (Casa style) */}
      {[-220, -80, 60, 200].map((x) => (
        <g key={x}>
          <path d={`M${x} 690 V560 a40 40 0 0 1 80 0 V690 Z`} fill="#0b0820" />
          <path d={`M${x + 6} 690 V562 a34 34 0 0 1 68 0 V690 Z`} fill="var(--lit)" style={{ opacity: "calc(0.15 + var(--lights) * 0.55)" }} />
        </g>
      ))}
      {/* upper windows */}
      {[-240, -140, -40, 60, 160].map((x) => (
        <rect key={x} x={x} y="420" width="60" height="80" rx="30" fill="var(--lit)" style={{ opacity: "calc(0.15 + var(--lights) * 0.6)" }} />
      ))}
      {/* rooftop neon */}
      <Sign text={label} x={0} y={372} w={300} lit={lit} />
      {/* crew silhouettes at the door */}
      <g fill="#06041a">
        <circle cx="-150" cy="615" r="12" />
        <rect x="-162" y="627" width="24" height="63" rx="8" />
        <circle cx="-118" cy="618" r="11" />
        <rect x="-129" y="629" width="22" height="61" rx="8" />
      </g>
    </g>
  )
}

function PhoneBooth({ label, lit }: { label: string; lit: boolean }) {
  return (
    <g>
      {/* low wall / corniche railing */}
      <rect x="-420" y="640" width="840" height="50" fill="var(--near)" />
      {[...Array(14)].map((_, i) => (
        <rect key={i} x={-410 + i * 60} y="600" width="8" height="40" fill="var(--near)" />
      ))}
      <rect x="-420" y="596" width="840" height="6" fill="var(--near)" />
      {/* booth */}
      <rect x="-60" y="470" width="120" height="220" rx="8" fill="#0b0820" stroke="#2b2355" strokeWidth="6" />
      <rect x="-48" y="486" width="96" height="150" rx="4" fill="var(--lit)" style={{ opacity: "calc(0.2 + var(--lights) * 0.65)" }} />
      <rect x="-40" y="540" width="36" height="60" rx="6" fill="#06041a" />
      <path d="M-30 548 q20 -10 24 20 q-4 20 -24 20" fill="none" stroke="#3fe0ff" strokeWidth="5" strokeLinecap="round" />
      <Sign text={label} x={0} y={446} w={260} grad="neon-pink" lit={lit} />
      {/* ring waves */}
      <g fill="none" stroke="#3fe0ff" strokeWidth="4" className="ring-waves">
        <path d="M70 520 a40 40 0 0 1 0 60" />
        <path d="M90 505 a60 60 0 0 1 0 90" />
        <path d="M-70 520 a40 40 0 0 0 0 60" />
        <path d="M-90 505 a60 60 0 0 0 0 90" />
      </g>
    </g>
  )
}
