"use client"

import Link from "next/link"
import { Palette, Shield, Sparkles, Zap, Wrench, Droplet, ArrowUpRight } from "lucide-react"
import { useLanguage } from "@/lib/i18n/language-context"
import { MissionTitle } from "@/components/gta/mission-title"

const serviceIcons = [Palette, Sparkles, Shield, Zap, Wrench, Droplet]
const tints = ["#ffd23f", "#ff8140", "#ff2a8a", "#9b4dff", "#3fe0ff", "#ff8140"]

export function Services() {
  const { d } = useLanguage()
  const services = d.services.items.map((item, i) => ({ ...item, icon: serviceIcons[i], tint: tints[i] }))

  return (
    <section id="services" className="relative py-24 md:py-36 overflow-hidden">
      <div className="absolute inset-0 stripe-bg" />
      <div className="absolute -left-40 top-20 h-[480px] w-[480px] rounded-full bg-violet/25 blur-[140px]" />
      <div className="absolute -right-40 bottom-0 h-[480px] w-[480px] rounded-full bg-primary/20 blur-[140px]" />

      <div className="container relative z-10 mx-auto px-4 lg:px-8">
        <div className="mb-14 md:mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <MissionTitle eyebrow={d.services.badge} line1={d.services.title1} line2={d.services.title2} />
          <Link href="/devis" className="btn-ghost font-display self-start md:self-auto inline-flex items-center gap-2 px-6 py-3 text-lg tracking-[0.2em] text-white">
            {d.nav.getQuote} <ArrowUpRight className="h-5 w-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {services.map((s, i) => (
            <article key={i} className="group glow-card p-7 md:p-8 flex flex-col gap-6">
              <div className="flex items-start justify-between">
                <div
                  className="grid h-14 w-14 place-items-center rounded-2xl border border-white/10"
                  style={{ background: `linear-gradient(135deg, ${s.tint}33, transparent)`, color: s.tint }}
                >
                  <s.icon className="h-7 w-7" strokeWidth={2} />
                </div>
                <span className="font-display text-5xl leading-none outline-text opacity-40 group-hover:opacity-100 transition-opacity">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-3xl tracking-[0.08em] text-white group-hover:gta-text transition-all">{s.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{s.description}</p>
              </div>

              <div className="mt-auto flex items-center justify-between pt-2">
                <span
                  className="font-display rounded-full px-3 py-1 text-xs tracking-[0.25em]"
                  style={{ background: `${s.tint}22`, color: s.tint, border: `1px solid ${s.tint}55` }}
                >
                  {d.services.premium}
                </span>
                <span className="h-[3px] w-16 rounded-full bg-[image:var(--gta-gradient)] opacity-60 group-hover:w-24 group-hover:opacity-100 transition-all" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
