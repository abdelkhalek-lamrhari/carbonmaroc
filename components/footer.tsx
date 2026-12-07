"use client"

import Link from "next/link"
import { Instagram, Facebook, Youtube, Mail, Phone } from "lucide-react"
import { useLanguage } from "@/lib/i18n/language-context"
import { Logo } from "@/components/gta/logo"

export function Footer() {
  const { d } = useLanguage()
  const links = [
    { href: "/#services", label: d.nav.services },
    { href: "/realisations", label: d.nav.gallery },
    { href: "/#about", label: d.nav.about },
    { href: "/#contact", label: d.nav.contact },
    { href: "/rendez-vous", label: d.nav.rdv },
    { href: "/devis", label: d.nav.devis },
  ]

  return (
    <footer className="relative bg-night overflow-hidden">
      <div className="gta-line" />
      <div className="absolute inset-0 stripe-bg" />
      <div className="absolute -bottom-40 left-1/2 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-primary/10 blur-[160px]" />

      <div className="container relative z-10 mx-auto px-4 lg:px-8 py-14 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-5 space-y-6">
            <Logo wordmarkClassName="text-3xl" className="h-14" />
            <p className="max-w-sm text-muted-foreground leading-relaxed">{d.footer.tagline}</p>
            <div className="flex gap-2">
              {[
                { href: "https://www.instagram.com/carbonmaroc/", icon: Instagram, tint: "#ff2a8a" },
                { href: "#", icon: Facebook, tint: "#3fe0ff" },
                { href: "#", icon: Youtube, tint: "#ff8140" },
              ].map(({ href, icon: Icon, tint }, i) => (
                <a
                  key={i}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white/70 transition-all hover:-translate-y-1"
                  style={{ ["--tint" as string]: tint }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = tint
                    e.currentTarget.style.borderColor = tint
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = ""
                    e.currentTarget.style.borderColor = ""
                  }}
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display mb-5 text-sm tracking-[0.3em] text-white/50">{d.footer.quickLinks}</h3>
            <ul className="space-y-3">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="font-display animated-underline pb-0.5 text-lg tracking-[0.15em] text-white/85 hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display mb-5 text-sm tracking-[0.3em] text-white/50">{d.footer.services}</h3>
            <ul className="space-y-3 text-muted-foreground">
              {d.footer.servicesList.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display mb-5 text-sm tracking-[0.3em] text-white/50">{d.footer.connect}</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li>
                <a href="tel:+212609544774" className="flex items-center gap-3 hover:text-white transition-colors" dir="ltr">
                  <Phone className="h-4 w-4 text-accent shrink-0" /> +212 609 544 774
                </a>
              </li>
              <li>
                <a href="mailto:soufianeharkati8@gmail.com" className="flex items-center gap-3 hover:text-white transition-colors break-all">
                  <Mail className="h-4 w-4 text-primary shrink-0" /> soufianeharkati8@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-3 border-t border-white/10 pt-6 text-sm text-white/50">
          <p>
            &copy; {new Date().getFullYear()} Carbon Maroc. {d.footer.rights}
          </p>
          <p className="font-display tracking-[0.2em]">{d.footer.designedFor}</p>
        </div>
      </div>

      {/* Giant ghost wordmark */}
      <div className="pointer-events-none relative z-0 -mb-8 select-none overflow-hidden text-center" aria-hidden="true">
        <span className="mission-title block text-[clamp(5rem,20vw,18rem)] outline-text opacity-[0.07]">CARBON MAROC</span>
      </div>
    </footer>
  )
}
