"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X, User } from "lucide-react"
import { Logo } from "@/components/gta/logo"
import { LanguageSwitcher } from "@/components/language-switcher"
import { useLanguage } from "@/lib/i18n/language-context"
import { useAuth } from "@/lib/supabase/auth-context"

// Single shared header used across the whole site (home + sub-pages).
// Transparent over the hero at the top, glass once scrolled.
export function SiteHeader() {
  const { d } = useLanguage()
  const { user } = useAuth()
  const accountHref = user ? "/mon-compte" : "/login"
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Lock body scroll while the mobile sheet is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  const links = [
    { href: "/#services", label: d.nav.services },
    { href: "/realisations", label: d.nav.gallery },
    { href: "/#about", label: d.nav.about },
    { href: "/#contact", label: d.nav.contact },
    { href: "/rendez-vous", label: d.nav.rdv },
  ]

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className={`gta-line transition-opacity duration-300 ${scrolled ? "opacity-100" : "opacity-0"}`} />
      <nav
        className={`transition-all duration-300 ${
          scrolled ? "bg-night/80 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.8)]" : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-4 lg:px-8">
          <div className={`flex items-center justify-between transition-all duration-300 ${scrolled ? "h-16 md:h-20" : "h-20 md:h-24"}`}>
            <Link href="/" className="group flex h-10 md:h-12 items-center" aria-label="Carbon Maroc">
              <Logo wordmarkClassName="text-xl md:text-2xl" className="transition-transform group-hover:scale-[1.03]" />
            </Link>

            {/* Desktop */}
            <div className="hidden lg:flex items-center gap-8">
              <ul className="flex items-center gap-7">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="font-display animated-underline pb-1 text-[15px] tracking-[0.2em] text-white/80 hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <LanguageSwitcher />
              <Link
                href={accountHref}
                aria-label="Mon compte"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-night/60 text-white/80 backdrop-blur-md transition-all hover:border-accent hover:text-accent"
              >
                <User className="h-4 w-4" strokeWidth={2.5} />
              </Link>
              <Link href="/devis" className="btn-gta font-display px-6 py-3 text-base tracking-[0.2em]">
                {d.nav.getQuote}
              </Link>
            </div>

            {/* Mobile toggle */}
            <button
              className="lg:hidden grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-night/60 text-white backdrop-blur-md"
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu"
              aria-expanded={open}
            >
              {open ? <X size={22} strokeWidth={2.5} /> : <Menu size={22} strokeWidth={2.5} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile sheet */}
      <div
        className={`lg:hidden fixed inset-x-0 top-[calc(4px+5rem)] bottom-0 transition-all duration-300 ${
          open ? "pointer-events-auto opacity-100 translate-y-0" : "pointer-events-none opacity-0 -translate-y-3"
        }`}
      >
        <div className="h-full gradient-bg border-t border-white/10 overflow-y-auto">
          <div className="container mx-auto px-4 py-8 flex flex-col gap-2">
            {links.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="mission-title text-5xl text-white/90 hover:text-white py-2"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <span className="gta-text">{String(i + 1).padStart(2, "0")}</span>&nbsp;{link.label}
              </Link>
            ))}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link href="/devis" onClick={() => setOpen(false)} className="btn-gta font-display px-6 py-3 text-lg tracking-[0.2em]">
                {d.nav.getQuote}
              </Link>
              <Link
                href={accountHref}
                onClick={() => setOpen(false)}
                className="btn-ghost font-display inline-flex items-center gap-2 px-5 py-3 text-lg tracking-[0.2em] text-white"
              >
                <User size={18} strokeWidth={2.5} /> {user ? "MON COMPTE" : "CONNEXION"}
              </Link>
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
