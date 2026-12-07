"use client"

import { Star } from "lucide-react"
import { useLanguage } from "@/lib/i18n/language-context"
import { MissionTitle } from "@/components/gta/mission-title"
import { Sun, Palms, Skyline } from "@/components/gta/scene"
import { Logo } from "@/components/gta/logo"

export function About() {
  const { d } = useLanguage()
  return (
    <section id="about" className="relative py-24 md:py-36 overflow-hidden">
      <div className="absolute inset-0 stripe-bg" />
      <div className="absolute -right-32 top-10 h-[520px] w-[520px] rounded-full bg-accent/10 blur-[150px]" />

      <div className="container relative z-10 mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Art panel — a mini "loading screen" */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="panel floaty aspect-[4/5] -rotate-2" style={{ ["--r" as string]: "-2deg" }}>
              <div className="absolute inset-0 gradient-bg" />
              <div className="absolute inset-0 grid-pattern" />
              <div className="absolute left-1/2 top-[14%] w-[70%] -translate-x-1/2">
                <Sun className="w-full h-auto" />
              </div>
              <div className="absolute inset-x-0 bottom-[20%]">
                <Skyline className="w-full h-[120px]" />
              </div>
              <div className="absolute inset-x-0 bottom-[12%]">
                <Palms className="w-full h-[200px]" />
              </div>
              <div className="absolute inset-x-0 bottom-0 h-[13%] bg-night">
                <div className="gta-line" />
              </div>
              <div className="absolute inset-x-0 bottom-[4%] flex justify-center">
                <Logo wordmarkClassName="text-2xl" className="h-12" />
              </div>
              <div className="absolute left-4 top-4 sticker font-display px-3 py-1 text-xs tracking-[0.25em]">{d.ui.city}</div>
            </div>
          </div>

          {/* Copy */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-8">
            <MissionTitle eyebrow={d.about.badge} line1={d.about.title1} line2={d.about.title2} />

            <p className="text-2xl md:text-3xl lg:text-[2.1rem] leading-tight text-white font-light">
              {d.about.leadPre}
              <span className="gta-text font-semibold">{d.about.leadHighlight}</span>.
            </p>

            <div className="grid gap-5 text-muted-foreground text-lg leading-relaxed">
              <p className="border-s-2 border-primary/70 ps-5">{d.about.para2}</p>
              <p className="border-s-2 border-accent/70 ps-5">{d.about.para3}</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
              <StatCard value="500+" label={d.about.statCars} />
              <StatCard value="10+" label={d.about.statYears} />
              <div className="glow-card p-6 col-span-2 sm:col-span-1">
                <div className="flex gap-1 text-gold">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-7 w-7 fill-current" />
                  ))}
                </div>
                <div className="font-display mt-3 text-sm tracking-[0.25em] text-white/70">{d.about.statSatisfaction}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="glow-card p-6">
      <div className="font-display text-5xl sm:text-6xl leading-none gta-text">{value}</div>
      <div className="font-display mt-3 text-sm tracking-[0.25em] text-white/70">{label}</div>
    </div>
  )
}
