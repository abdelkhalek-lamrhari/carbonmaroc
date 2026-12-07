"use client"

import { useLanguage } from "@/lib/i18n/language-context"

/** Infinite ticker of services, like a radio-station bumper. */
export function Marquee() {
  const { d } = useLanguage()
  const items = [...d.footer.servicesList, d.ui.city]
  const row = [...items, ...items]
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-night/70 py-4 backdrop-blur-sm" dir="ltr">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />
      <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-xl md:text-2xl tracking-[0.2em] text-white/90">
            {item}
            <span className="h-2 w-2 rounded-full bg-[image:var(--gta-gradient)]" />
          </span>
        ))}
      </div>
    </div>
  )
}
