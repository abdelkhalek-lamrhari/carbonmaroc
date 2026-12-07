"use client"

import { MapPin, Phone, Instagram, MessageCircle, ArrowUpRight, Signal, Wifi, BatteryFull } from "lucide-react"
import { useLanguage } from "@/lib/i18n/language-context"
import { MissionTitle } from "@/components/gta/mission-title"
import { Sun, Palms } from "@/components/gta/scene"

type Row = {
  href: string
  icon: typeof Phone
  title: string
  value: string
  tint: string
  external?: boolean
}

export function Contact() {
  const { d } = useLanguage()

  const rows: Row[] = [
    { href: "https://wa.me/212604393431", icon: MessageCircle, title: d.contact.whatsapp, value: "0604-393431", tint: "#25D366", external: true },
    { href: "tel:+212609544774", icon: Phone, title: d.contact.callUs, value: "+212 609 544 774", tint: "#3fe0ff" },
    { href: "tel:+212620050948", icon: Phone, title: d.contact.callUs, value: "+212 620 050 948", tint: "#ffd23f" },
    { href: "https://www.instagram.com/carbonmaroc/", icon: Instagram, title: d.contact.instagram, value: "@carbonmaroc", tint: "#ff2a8a", external: true },
    { href: "https://maps.app.goo.gl/3hqaft64YaUZbCyd9", icon: MapPin, title: d.contact.location, value: d.contact.locationValue, tint: "#ff8140", external: true },
  ]

  return (
    <section id="contact" className="relative py-24 md:py-36 overflow-hidden">
      <div className="absolute inset-0 gradient-bg opacity-60" />
      <div className="absolute inset-0 grid-pattern" />
      <div className="absolute inset-x-0 bottom-0 pointer-events-none opacity-70">
        <Palms className="w-full h-[220px] md:h-[320px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <MissionTitle eyebrow={d.contact.badge} line1={d.contact.title} />
            <p className="max-w-lg text-xl md:text-2xl text-white/85">{d.contact.subtitle}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href="https://wa.me/212604393431" target="_blank" rel="noopener noreferrer" className="btn-gta font-display inline-flex items-center gap-2 px-7 py-4 text-lg tracking-[0.2em]">
                <MessageCircle className="h-5 w-5" /> WHATSAPP
              </a>
              <a href="tel:+212609544774" className="btn-ghost font-display inline-flex items-center gap-2 px-7 py-4 text-lg tracking-[0.2em] text-white">
                <Phone className="h-5 w-5" /> {d.contact.callUs}
              </a>
            </div>
          </div>

          {/* In-game phone */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[380px] rotate-[-3deg] hover:rotate-0 transition-transform duration-500">
              <div className="absolute -inset-4 rounded-[48px] bg-[image:var(--gta-gradient)] opacity-50 blur-2xl" />
              <div className="relative rounded-[40px] border-[6px] border-night bg-night shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)] overflow-hidden">
                {/* status bar */}
                <div className="flex items-center justify-between px-6 pt-4 pb-2 text-[11px] text-white/80">
                  <span className="font-semibold">21:06</span>
                  <div className="flex items-center gap-1.5">
                    <Signal className="h-3.5 w-3.5" />
                    <Wifi className="h-3.5 w-3.5" />
                    <BatteryFull className="h-4 w-4" />
                  </div>
                </div>
                <div className="mx-auto h-5 w-28 -mt-9 mb-6 rounded-full bg-black" />

                {/* wallpaper header */}
                <div className="relative mx-3 h-32 rounded-3xl overflow-hidden gradient-bg">
                  <div className="absolute left-1/2 top-2 w-32 -translate-x-1/2">
                    <Sun className="w-full h-auto" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0">
                    <Palms className="w-full h-16" />
                  </div>
                  <div className="absolute inset-x-0 bottom-3 text-center font-display text-2xl tracking-[0.2em] text-white drop-shadow-[0_2px_0_rgba(0,0,0,0.8)]">
                    CARBON MAROC
                  </div>
                </div>

                {/* contact rows */}
                <ul className="p-3 space-y-2">
                  {rows.map((r) => (
                    <li key={r.href + r.value}>
                      <a
                        href={r.href}
                        target={r.external ? "_blank" : undefined}
                        rel={r.external ? "noopener noreferrer" : undefined}
                        className="group flex items-center gap-4 rounded-2xl border border-white/8 bg-white/[0.04] px-4 py-3 transition-all hover:bg-white/[0.08] hover:border-white/20"
                      >
                        <span
                          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl"
                          style={{ background: `${r.tint}26`, color: r.tint }}
                        >
                          <r.icon className="h-5 w-5" strokeWidth={2.2} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="font-display block text-base tracking-[0.15em] text-white">{r.title}</span>
                          <span className="block truncate text-sm text-white/60" dir="ltr">
                            {r.value}
                          </span>
                        </span>
                        <ArrowUpRight className="h-5 w-5 text-white/30 transition-all group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="mx-auto mb-3 h-1.5 w-32 rounded-full bg-white/30" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
