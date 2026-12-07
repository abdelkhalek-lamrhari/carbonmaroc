"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import Link from "next/link"
import { useLanguage } from "@/lib/i18n/language-context"
import { useAuth } from "@/lib/supabase/auth-context"
import { supabase } from "@/lib/supabase/client"
import { finishLabel, type Project } from "@/lib/supabase/types"
import { LANGS, LANG_LABELS } from "@/lib/i18n/translations"
import { Intro } from "./intro"
import { Rolls } from "./rolls"
import { BeforeAfter, Process, Faq, WaFab } from "./extras"
import { Showcase } from "./showcase"
import "./vi.css"

const WA = "https://wa.me/212604393431"
const IG = "https://www.instagram.com/carbonmaroc/"

/* ── helpers ────────────────────────────────────────────── */
const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="rtl:-scale-x-100">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setOn(true), io.disconnect()), { rootMargin: "0px 0px -12% 0px" })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className={`reveal ${on ? "in" : ""} ${className}`}>
      {children}
    </div>
  )
}

/* ── nav ────────────────────────────────────────────────── */
function Nav() {
  const { d, lang, setLang } = useLanguage()
  const { user } = useAuth()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 80)
    f()
    window.addEventListener("scroll", f, { passive: true })
    return () => window.removeEventListener("scroll", f)
  }, [])
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : ""
    return () => {
      document.documentElement.style.overflow = ""
    }
  }, [open])
  const links = [
    { href: "/#services", l: d.nav.services },
    { href: "/#vinyles", l: d.vi.rolls.title },
    { href: "/realisations", l: d.nav.gallery },
    { href: "/devis", l: d.nav.devis },
    { href: "/rendez-vous", l: d.nav.rdv },
    { href: "/#about", l: d.nav.about },
    { href: "/#contact", l: d.nav.contact },
    { href: user ? "/mon-compte" : "/login", l: user ? d.vi.nav.account : d.vi.nav.login },
  ]
  return (
    <>
      <header className={`vi-nav ${scrolled ? "scrolled" : ""}`}>
        <a href="#top" className="mark" aria-label="Carbon Maroc"><img src="/brand/cm-mark.png" alt="" /></a>
        <div className="right">
          <Link href="/devis" className="btn pink sm">{d.vi.nav.cta}</Link>
          <button className="burger" aria-label={d.vi.nav.menu} aria-expanded={open} onClick={() => setOpen(true)}><i /><i /><i /></button>
        </div>
      </header>
      {open && (
        <div className="vi-menu" role="dialog" aria-modal="true">
          <button className="vi-menu-close" aria-label={d.vi.nav.close} onClick={() => setOpen(false)}>×</button>
          <nav>
            {links.map((x) => (
              <Link key={x.href + x.l} href={x.href} onClick={() => setOpen(false)} className="display">{x.l}</Link>
            ))}
          </nav>
          <div className="vi-menu-foot">
            <div className="langs">
              {LANGS.map((l) => (
                <button key={l} onClick={() => setLang(l)} className={lang === l ? "on" : ""} aria-pressed={lang === l}>{LANG_LABELS[l]}</button>
              ))}
            </div>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="btn lime">WhatsApp</a>
          </div>
        </div>
      )}
    </>
  )
}

/* ── sections ───────────────────────────────────────────── */
function Hero() {
  const { d } = useLanguage()
  return (
    <section className="vi-hero" id="top">
      <img className="bg bg-d" src="/vi/wallpaper-2.jpg" alt="Carbon Maroc Casablanca" />
      <img className="bg bg-m" src="/vi/casa-sunset.jpg" alt="" aria-hidden="true" />
      <div className="inner">
        <h1 className="sr-only">Carbon Maroc Casablanca</h1>
        <img className="logo logo-m" src="/brand/cm-logo.png" alt="" aria-hidden="true" />
        <h4>{d.vi.hero.tag}</h4>
        <Link href="/rendez-vous" className="btn pink">{d.vi.hero.cta}</Link>
      </div>
    </section>
  )
}

function Reel() {
  const { d } = useLanguage()
  return (
    <Reveal>
      <Link href="/realisations" className="vi-card trailer">
        <img className="bg" src="/vi/owner-sunset.jpg" alt="" />
        <div className="scrim" />
        <span className="play" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z" /></svg>
        </span>
        <div className="cap">
          <h2 className="display">{d.vi.reel.title}</h2>
          <p>{d.vi.reel.label}</p>
        </div>
      </Link>
    </Reveal>
  )
}

type Copy = { eyebrow?: string; title: string; text: string; cta: string }
function Feature({ img, c, href, tone = "lime", side = "right" }: { img: string; c: Copy; href: string; tone?: "lime" | "pink" | "peach"; side?: "right" | "left" | "bottom" }) {
  return (
    <Reveal>
      <article className={`vi-card feature ${side}`}>
        <img className="bg" src={img} alt="" />
        <div className="scrim" />
        <div className="copy">
          {c.eyebrow && <span className="eyebrow">{c.eyebrow}</span>}
          <h4 className="display">{c.title}</h4>
          <p>{c.text}</p>
          <Link href={href} className={`btn ${tone}`}>{c.cta} <Arrow /></Link>
        </div>
      </article>
    </Reveal>
  )
}

function Quote() {
  const { d } = useLanguage()
  return (
    <Reveal>
      <article className="vi-card ultimate" id="devis">
        <img className="bg" src="/vi/ultimate-bg2.jpg" alt="" />
        <div className="scrim" />
        <div className="art">
          <span className="label">{d.vi.quote.label}</span>
          <img className="key cut" src="/vi/owner-cut.png" alt="Carbon Maroc" />
        </div>
        <div className="copy">
          <h4 className="display">{d.vi.quote.title}</h4>
          <p>{d.vi.quote.text}</p>
          <Link href="/devis" className="btn peach">{d.vi.quote.cta} <Arrow /></Link>
        </div>
      </article>
    </Reveal>
  )
}

function Bleed({ img }: { img: string }) {
  return (
    <div className="bleed">
      <img src={img} alt="" />
    </div>
  )
}

function Story() {
  const { d } = useLanguage()
  return (
    <section className="story wrap" id="about">
      <Reveal>
        <h4>{d.vi.story.title}</h4>
        <p>{d.vi.story.text}</p>
      </Reveal>
    </section>
  )
}

function Services() {
  const { d } = useLanguage()
  return (
    <section className="wrap" style={{ marginTop: 110 }} id="services">
      <div className="section-head">
        <h4>{d.vi.shop.title}</h4>
        <Link href="/devis">{d.vi.shop.all} <Arrow /></Link>
      </div>
      <div className="shop">
        <Reveal>
          <article className="vi-card">
            <img className="bg" src="/vi/casa-twilight.jpg" alt="" />
            <div className="scrim" />
            <div className="copy">
              <span className="eyebrow">{d.vi.shop.a.eyebrow}</span>
              <h4 className="display">{d.vi.shop.a.title}</h4>
              <Link href="/rendez-vous" className="btn pink">{d.vi.shop.a.cta} <Arrow /></Link>
            </div>
          </article>
        </Reveal>
        <Reveal>
          <article className="vi-card light">
            <img className="art" src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/seat-leon-fr-SdVctfkoagPKwZdbSBmPsanDJlV3Rz.jpeg" alt="Seat Leon FR — covering complet" />
            <div className="copy">
              <span className="eyebrow">{d.vi.shop.b.eyebrow}</span>
              <h4 className="display">{d.vi.shop.b.title}</h4>
              <Link href="/devis" className="btn pink">{d.vi.shop.b.cta} <Arrow /></Link>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}

type Item = { src: string; title: string; category: string }
const FALLBACK: Item[] = [
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/golf8-gtd-XUnAKwV4NRrrdrUgg147gbVjWcal1x.jpeg", title: "VW Golf 8 GTD — Full Wrap & Wheel Paint", category: "Full Wrap" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/seat-leon-fr-SdVctfkoagPKwZdbSBmPsanDJlV3Rz.jpeg", title: "Seat Leon FR — Full Wrap", category: "Full Wrap" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-removebg-preview-2WwTlSGo86ZncwUDeV4lVmSzH9udDe.png", title: "Mercedes C63 AMG", category: "Chrome Delete" },
]

function LatestWork() {
  const { d } = useLanguage()
  const [projects, setProjects] = useState<Project[] | null>(null)
  useEffect(() => {
    supabase
      .from("projects")
      .select("id, title, image_url, finish, car_type")
      .eq("is_published", true)
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: false })
      .limit(3)
      .then(({ data, error }) => setProjects(!error && data ? (data as Project[]) : []))
  }, [])
  const usingDb = !!projects && projects.length > 0
  const items: Item[] = usingDb ? projects!.map((p) => ({ src: p.image_url || "/placeholder.svg", title: p.title, category: p.finish })) : FALLBACK
  const label = (c: string) => (usingDb ? finishLabel(c) : (d.gallery.categories[c] ?? c))
  return (
    <section className="wrap" style={{ marginTop: 110 }} id="gallery">
      <div className="section-head">
        <h4>{d.vi.news.title}</h4>
        <Link href="/realisations">{d.vi.news.all} <Arrow /></Link>
      </div>
      <div className="news">
        {items.map((n) => (
          <Reveal key={n.src}>
            <Link href="/realisations">
              <img src={n.src} alt={n.title} />
              <div className="body">
                <h4>{n.title}</h4>
                <p>{label(n.category)}</p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Footer() {
  const { d } = useLanguage()
  const links = ["/devis", "/rendez-vous", "/realisations", "/login"]
  const socials = [
    { l: "Instagram", h: IG, p: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM17.5 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" },
    { l: "WhatsApp", h: WA, p: "M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.1 14.9l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 0 1 12 4zm-3 4.5c-.2 0-.5 0-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.2 5 4.4 2.5 1 3 .8 3.5.7.5 0 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4l-.5-.3-1.8-.9c-.2-.1-.4-.1-.6.1l-.8 1c-.2.2-.3.2-.6.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.4 0-.5.2-.7l.5-.6.3-.5v-.5l-.8-2c-.2-.5-.4-.4-.6-.4H9z" },
    { l: "Facebook", h: "#", p: "M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.6 1.6-1.6h1.7V4.4A22 22 0 0 0 14.3 4c-2.5 0-4.2 1.5-4.2 4.3v2.5H7.3V14h2.8v8h3.4z" },
    { l: "YouTube", h: "#", p: "M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.3 5 12 5 12 5s-6.3 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12c0 1.6.1 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.7 19 12 19 12 19s6.3 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.3-1.6.4-3.2.4-4.8s-.1-3.2-.4-4.8zM10 15V9l5.2 3L10 15z" },
  ]
  return (
    <footer className="vi-foot wrap" id="contact">
      <img className="endlogo" src="/brand/cm-logo.png" alt="Carbon Maroc" />
      <a href={WA} target="_blank" rel="noopener noreferrer" className="propaganda">
        <strong><span className="r">☏</span> {d.vi.foot.whatsapp} · 06 04 39 34 31</strong>
        <p>{d.vi.foot.whatsappText}</p>
      </a>
      <div className="social">
        {socials.map((s) => (
          <a key={s.l} href={s.h} target={s.h.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" aria-label={s.l}>
            <svg viewBox="0 0 24 24" fill="currentColor"><path d={s.p} /></svg>
          </a>
        ))}
      </div>
      <div className="legal">
        {d.vi.foot.legal.map((l, i) => (
          <Link key={l} href={links[i]}>{l}</Link>
        ))}
        <a href="tel:+212609544774" dir="ltr">+212 609 544 774</a>
        <a href="mailto:soufianeharkati8@gmail.com">soufianeharkati8@gmail.com</a>
      </div>
      <div className="esrb">
        <div className="box">CM</div>
        <div className="rows">
          <div>{d.vi.foot.box} · {d.vi.foot.hours}</div>
          <div>© {new Date().getFullYear()} Carbon Maroc. {d.vi.foot.rights}</div>
        </div>
      </div>
    </footer>
  )
}

/* ── page ───────────────────────────────────────────────── */
export function ViPage() {
  const { d } = useLanguage()
  const v = d.vi
  return (
    <div className="vi">
      <Intro />
      <Nav />
      <Hero />

      <main className="wrap stack" style={{ marginTop: -40 }}>
        <Reel />
        <Feature img="/vi/owner-vice.jpg" c={v.wrap} href="/devis" tone="pink" side="bottom" />
      </main>

      <Bleed img="/vi/casa-twilight.jpg" />

      <div className="wrap stack" style={{ marginTop: -80 }}>
        <Quote />
        <Feature img="/vi/owner-beach.jpg" c={v.ppf} href="/devis" tone="lime" />
      </div>

      <Bleed img="/vi/casa-sunset.jpg" />

      <Story />

      <div className="wrap stack">
        <Feature img="/vi/owner-amg.jpg" c={v.f1} href="/devis" tone="peach" side="left" />
        <Feature img="/vi/extended-look.jpg" c={v.f2} href="/devis" tone="lime" />
        <Feature img="/vi/owner-sunset.jpg" c={v.f3} href="/realisations" tone="peach" side="left" />
        <Feature img="/vi/owner-beach.jpg" c={v.f4} href="/rendez-vous" tone="pink" />
        <Feature img="/vi/owner-vice.jpg" c={v.f5} href="/signup" tone="peach" side="left" />
      </div>

      <Rolls />
      <Showcase />
      <BeforeAfter />
      <Process />
      <Services />
      <LatestWork />
      <Faq />
      <Footer />
      <WaFab />
    </div>
  )
}
