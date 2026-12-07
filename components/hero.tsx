"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Star } from "lucide-react"
import { useLanguage } from "@/lib/i18n/language-context"
import { Sun, Palms, Skyline, HeroCar } from "@/components/gta/scene"

export function Hero() {
  const { d } = useLanguage()
  const [y, setY] = useState(0)

  useEffect(() => {
    const onScroll = () => setY(window.scrollY)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <section className="relative min-h-[100svh] overflow-hidden gradient-bg">
      {/* ── Sky layers ─────────────────────────────── */}
      <div className="absolute inset-0 grid-pattern" />

      {/* sun */}
      <div
        className="absolute start-[60%] top-[12%] w-[min(54vw,400px)] md:start-[42%] md:top-[12%] md:w-[min(42vw,560px)]"
        style={{ transform: `translateY(${y * 0.12}px)` }}
      >
        <Sun className="w-full h-auto" />
      </div>

      {/* skyline */}
      <div className="absolute inset-x-0 bottom-[14%] md:bottom-[9%]" style={{ transform: `translateY(${y * 0.06}px)` }}>
        <Skyline className="w-full h-[160px] md:h-[280px]" />
      </div>

      {/* road */}
      <div className="absolute inset-x-0 bottom-0 h-[14%] md:h-[9%] bg-night">
        <div className="absolute inset-x-0 top-0 gta-line opacity-90" />
        <div className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-[repeating-linear-gradient(90deg,#ffd23f_0_48px,transparent_48px_96px)] opacity-70" />
      </div>

      {/* palms */}
      <div className="absolute inset-x-0 bottom-[12%] md:bottom-[8%] pointer-events-none">
        <Palms className="w-full h-[180px] md:h-[360px] sway" />
      </div>

      {/* car */}
      <div
        className="absolute bottom-[9%] md:bottom-[5%] end-[-8%] md:end-[1%] w-[112%] sm:w-[80%] md:w-[56%] lg:w-[50%] max-w-[960px] pointer-events-none rtl:-scale-x-100"
        style={{ translate: `calc(${y * -0.08}px * var(--dir, 1)) 0` }}
      >
        <HeroCar className="w-full h-auto drop-shadow-[0_40px_60px_rgba(0,0,0,0.6)]" />
      </div>

      {/* ── Copy ────────────────────────────────────── */}
      <div className="relative z-10 container mx-auto px-4 lg:px-8 pt-28 md:pt-36 pb-[62%] sm:pb-[40%] md:pb-44">
        <div className="max-w-3xl">
          <div className="rise inline-flex items-center gap-3 rounded-full border border-white/15 bg-night/50 px-4 py-2 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_#3fe0ff]" />
            <span className="font-display text-sm tracking-[0.3em] text-white/90">{d.ui.city}</span>
          </div>

          <h1 className="mission-title mt-6 text-[clamp(4.5rem,14vw,11rem)]" style={{ animationDelay: "0.1s" }}>
            <span className="block text-white rise" style={{ animationDelay: "0.05s" }}>
              CARBON
            </span>
            <span className="block gta-text rise" style={{ animationDelay: "0.2s" }}>
              MAROC
            </span>
          </h1>

          <p className="rise mt-4 font-display text-xl sm:text-2xl md:text-3xl tracking-[0.2em] text-white/85" style={{ animationDelay: "0.3s" }}>
            {d.hero.tagline}
          </p>

          <div className="rise mt-8 flex flex-col sm:flex-row gap-4" style={{ animationDelay: "0.4s" }}>
            <Link href="/rendez-vous" className="btn-gta font-display aggressive-pulse px-9 py-4 text-center text-xl tracking-[0.2em]">
              {d.hero.bookNow}
            </Link>
            <a href="#gallery" className="btn-ghost font-display px-9 py-4 text-center text-xl tracking-[0.2em] text-white">
              {d.hero.gallery}
            </a>
          </div>

          <div className="rise mt-10 flex flex-wrap gap-3" style={{ animationDelay: "0.5s" }}>
            <Stat value="500+" label={d.hero.statProjects} />
            <Stat value="10+" label={d.hero.statYears} />
            <div className="hud-chip">
              <div className="flex items-center gap-1 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <div className="mt-1 text-[11px] uppercase tracking-[0.25em] text-white/60">{d.hero.statQuality}</div>
            </div>
          </div>
        </div>
      </div>

    </section>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="hud-chip">
      <div className="font-display text-3xl md:text-4xl leading-none gta-text-warm">{value}</div>
      <div className="mt-1 text-[11px] uppercase tracking-[0.25em] text-white/60">{label}</div>
    </div>
  )
}
