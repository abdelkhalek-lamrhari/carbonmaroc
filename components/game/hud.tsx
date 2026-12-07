"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Menu, X, Radio, Sun, Moon, Sunrise, Sunset, User, Star } from "lucide-react"
import { useLanguage } from "@/lib/i18n/language-context"
import { useAuth } from "@/lib/supabase/auth-context"
import { LanguageSwitcher } from "@/components/language-switcher"
import { PALETTES, SECTIONS, STATIONS, TIMES, useGame, useGameState, type TimeKey } from "./store"

const TIME_ICON: Record<TimeKey, typeof Sun> = { dawn: Sunrise, day: Sun, golden: Sunset, night: Moon }

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex flex-col leading-none ${className}`}>
      <span className="font-grotesk font-black italic tracking-tight text-white text-[1.05rem]">CARBON MAROC</span>
      <span className="blackletter text-[0.95rem] gta-text -mt-0.5">Casa Blanca</span>
    </span>
  )
}

export function Hud() {
  const { d } = useLanguage()
  const { store, motion } = useGame()
  const s = useGameState()
  const { user } = useAuth()
  const [flash, setFlash] = useState(false)
  const station = STATIONS[s.station % STATIONS.length]
  const TimeIcon = TIME_ICON[s.time]
  const objective = d.game.objectives[s.section]

  // objective flash on change
  useEffect(() => {
    setFlash(true)
    const t = setTimeout(() => setFlash(false), 700)
    return () => clearTimeout(t)
  }, [s.section])

  // Esc toggles pause
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") store.set((st) => ({ paused: !st.paused }))
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [store])

  const cycleTime = () => store.set((st) => ({ time: TIMES[(TIMES.indexOf(st.time) + 1) % TIMES.length] }))
  const cycleStation = () => store.set((st) => ({ station: (st.station + 1) % STATIONS.length }))

  return (
    <>
      {/* top bar */}
      <div className="hud hud-top">
        <div className="flex items-center gap-2 pointer-events-auto">
          <Link href="/" className="hud-pill px-3 py-1.5" aria-label="Carbon Maroc">
            <Wordmark />
          </Link>
          <button onClick={cycleStation} className="hud-pill hidden sm:flex items-center gap-2 px-3 py-2" title={station.genre}>
            <Radio className="h-4 w-4 text-accent" />
            <span className="eq" aria-hidden="true"><i /><i /><i /><i /></span>
            <span className="font-grotesk text-[11px] font-bold tracking-[0.15em] text-white">{station.name}</span>
            <span className="font-grotesk text-[11px] text-white/50">{station.freq}</span>
          </button>
          <button onClick={cycleTime} className="hud-pill flex items-center gap-2 px-3 py-2" title={d.game.hud.time}>
            <TimeIcon className="h-4 w-4 text-gold" />
            <span className="font-grotesk hidden md:inline text-[11px] font-bold tracking-[0.15em] text-white">{d.game.time[s.time]}</span>
          </button>
        </div>

        <div className="flex items-center gap-2 pointer-events-auto">
          <div className="hud-pill hidden lg:flex items-center gap-3 px-3 py-2">
            <span className="flex gap-0.5 text-gold">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}</span>
            <span className="font-grotesk text-[11px] font-bold tracking-[0.15em] text-white/80">{d.game.hud.projects}</span>
            <Counter to={500} className="font-grotesk text-sm font-black text-white tabular-nums" />
          </div>
          <Link href="/devis" className="btn-gta font-grotesk px-4 py-2 text-[12px] font-black uppercase tracking-[0.12em]">
            {d.nav.getQuote}
          </Link>
          <button
            onClick={() => store.set({ paused: true })}
            className="hud-pill grid h-10 w-10 place-items-center"
            aria-label={d.game.hud.pause}
          >
            <Menu className="h-5 w-5 text-white" />
          </button>
        </div>
      </div>

      {/* bottom */}
      <div className="hud hud-bottom">
        <Minimap />
        <div className={`hud-pill objective px-4 py-2.5 ${flash ? "flash" : ""}`}>
          <span className="font-grotesk text-[10px] font-bold tracking-[0.25em] text-gold">{d.game.hud.objective}</span>
          <span className="font-grotesk text-[13px] font-bold text-white">{objective}</span>
        </div>
      </div>

      {/* pause menu */}
      {s.paused && (
        <div className="pause" role="dialog" aria-modal="true">
          <div className="pause-bg" onClick={() => store.set({ paused: false })} />
          <div className="pause-panel">
            <div className="flex items-start justify-between">
              <div>
                <div className="font-grotesk text-[11px] font-bold tracking-[0.35em] text-gold">{d.game.hud.pause}</div>
                <div className="blackletter text-5xl text-white leading-none mt-1">Casa Blanca</div>
              </div>
              <button onClick={() => store.set({ paused: false })} className="hud-pill grid h-10 w-10 place-items-center" aria-label={d.game.hud.resume}>
                <X className="h-5 w-5 text-white" />
              </button>
            </div>

            <ul className="mt-6 space-y-1">
              {SECTIONS.map((k, i) => (
                <li key={k}>
                  <a
                    href={`#${k}`}
                    onClick={() => store.set({ paused: false })}
                    className={`pause-item ${s.section === k ? "active" : ""}`}
                  >
                    <span className="font-grotesk text-xs tabular-nums text-white/40">{String(i).padStart(2, "0")}</span>
                    <span className="font-grotesk text-2xl font-black italic uppercase tracking-tight">{d.game.locations[k]}</span>
                  </a>
                </li>
              ))}
              <li className="pt-2 border-t border-white/10 mt-2">
                <Link href="/realisations" onClick={() => store.set({ paused: false })} className="pause-item">
                  <span className="font-grotesk text-xs text-white/40">→</span>
                  <span className="font-grotesk text-lg font-bold uppercase">{d.nav.gallery}</span>
                </Link>
              </li>
              <li>
                <Link href="/rendez-vous" onClick={() => store.set({ paused: false })} className="pause-item">
                  <span className="font-grotesk text-xs text-white/40">→</span>
                  <span className="font-grotesk text-lg font-bold uppercase">{d.nav.rdv}</span>
                </Link>
              </li>
              <li>
                <Link href={user ? "/mon-compte" : "/login"} onClick={() => store.set({ paused: false })} className="pause-item">
                  <User className="h-4 w-4 text-white/40" />
                  <span className="font-grotesk text-lg font-bold uppercase">{user ? "Mon compte" : "Connexion"}</span>
                </Link>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              <LanguageSwitcher />
              <div className="hud-pill flex items-center gap-1 p-1">
                {TIMES.map((t) => {
                  const I = TIME_ICON[t]
                  return (
                    <button
                      key={t}
                      onClick={() => store.set({ time: t })}
                      className={`grid h-8 w-8 place-items-center rounded-full transition ${s.time === t ? "bg-[image:var(--gta-warm)] text-white" : "text-white/60 hover:text-white"}`}
                      title={d.game.time[t]}
                      style={{ ["--c" as string]: PALETTES[t].skyBot }}
                    >
                      <I className="h-4 w-4" />
                    </button>
                  )
                })}
              </div>
              <Link href="/devis" className="btn-gta font-grotesk ms-auto px-5 py-2.5 text-sm font-black uppercase tracking-[0.12em]">
                {d.nav.getQuote}
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

/** Radar-style minimap: the road with the 5 locations; the car dot tracks progress. */
function Minimap() {
  const { motion } = useGame()
  const { d } = useLanguage()
  const s = useGameState()
  const carRef = useRef<SVGGElement>(null)
  useEffect(() => {
    return motion.subscribe((m) => {
      const x = 16 + m.progress * 108
      carRef.current?.setAttribute("transform", `translate(${x} 70)`)
    })
  }, [motion])
  return (
    <div className="minimap hud-pill" aria-hidden="true">
      <svg viewBox="0 0 140 140" className="h-full w-full">
        <defs>
          <radialGradient id="mm-bg">
            <stop offset="0" stopColor="#1b1340" />
            <stop offset="1" stopColor="#07051a" />
          </radialGradient>
        </defs>
        <rect width="140" height="140" rx="18" fill="url(#mm-bg)" />
        {/* blocks */}
        <g fill="#2b2355" opacity="0.6">
          <rect x="10" y="14" width="30" height="30" rx="3" />
          <rect x="50" y="10" width="40" height="34" rx="3" />
          <rect x="100" y="18" width="28" height="26" rx="3" />
          <rect x="10" y="96" width="36" height="30" rx="3" />
          <rect x="56" y="100" width="30" height="26" rx="3" />
          <rect x="96" y="94" width="32" height="32" rx="3" />
        </g>
        {/* road */}
        <rect x="0" y="58" width="140" height="24" fill="#120d2a" />
        <line x1="0" x2="140" y1="70" y2="70" stroke="#ffd23f" strokeWidth="1.5" strokeDasharray="6 5" opacity="0.7" />
        {/* locations */}
        {SECTIONS.map((k, i) => {
          const x = 16 + (i / (SECTIONS.length - 1)) * 108
          const active = s.section === k
          return (
            <g key={k} transform={`translate(${x} ${i % 2 ? 86 : 54})`}>
              <circle r={active ? 5 : 3.5} fill={active ? "#ff2a8a" : "#3fe0ff"} />
              {active && <circle r="9" fill="none" stroke="#ff2a8a" strokeWidth="1.5" className="mm-ping" />}
            </g>
          )
        })}
        {/* car */}
        <g ref={carRef} transform="translate(16 70)">
          <path d="M-7 -4 L5 -4 L8 0 L5 4 L-7 4 Z" fill="#fff" />
        </g>
        {/* compass */}
        <text x="128" y="134" fontSize="9" fontFamily="var(--font-archivo)" fontWeight="700" fill="#ffffff80">N</text>
      </svg>
      <div className="font-grotesk absolute left-2 top-1.5 text-[9px] font-bold tracking-[0.25em] text-white/60">{d.game.hud.map}</div>
    </div>
  )
}

function Counter({ to, className }: { to: number; className?: string }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    let raf = 0
    const start = performance.now()
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1400)
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [to])
  return <span className={className}>{n}+</span>
}
