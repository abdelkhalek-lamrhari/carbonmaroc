"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowDown, ArrowUpRight, Check, Instagram, MapPin, MessageCircle, Phone, PhoneOff, Star, X, ChevronLeft, ChevronRight } from "lucide-react"
import { useLanguage } from "@/lib/i18n/language-context"
import { supabase } from "@/lib/supabase/client"
import { finishLabel, type Project } from "@/lib/supabase/types"
import { MissionCard } from "./mission-card"
import { FINISH_SWATCH } from "./car"
import { FINISHES, FINISH_TO_DB, useGame, useGameState } from "./store"

/* ── 00 · SPAWN ───────────────────────────────────────────── */
export function Spawn() {
  const { d } = useLanguage()
  return (
    <MissionCard id="spawn" bare className="relative max-w-3xl">
      <div className="copy-shade" aria-hidden="true" />
      <div className="font-grotesk text-sm font-bold tracking-[0.35em] text-white/80 drop-shadow">{d.game.spawn.welcome}</div>
      <h1 className="mt-2 leading-[0.82]">
        <span className="font-grotesk block text-[clamp(3.6rem,11vw,9.5rem)] font-black italic tracking-[-0.04em] text-white title-stroke">CARBON MAROC</span>
        <span className="blackletter block text-[clamp(3rem,9vw,7.5rem)] gta-text -mt-2 pe-4 drop-shadow-[0_6px_0_rgba(0,0,0,.6)]">{d.game.spawn.city}</span>
      </h1>
      <p className="font-grotesk mt-5 text-base md:text-xl font-bold tracking-[0.2em] text-white/90 drop-shadow">{d.hero.tagline}</p>
      <div className="mt-7 flex flex-wrap gap-3">
        <Link href="/rendez-vous" className="btn-gta font-grotesk px-7 py-3.5 text-sm font-black uppercase tracking-[0.15em]">
          {d.hero.bookNow}
        </Link>
        <a href="#modshop" className="btn-ghost solid font-grotesk inline-flex items-center gap-2 px-7 py-3.5 text-sm font-black uppercase tracking-[0.15em] text-white">
          {d.game.spawn.drive} <ArrowDown className="h-4 w-4 animate-bounce" />
        </a>
      </div>
      <div className="font-grotesk mt-8 inline-flex items-center gap-3 text-[11px] font-bold tracking-[0.3em] text-white/60">
        <span className="scroll-mouse" aria-hidden="true"><i /></span>
        {d.game.spawn.scroll}
      </div>
    </MissionCard>
  )
}

/* ── 01 · MOD SHOP (wrap configurator) ─────────────────────── */
export function ModShop() {
  const { d } = useLanguage()
  const { store } = useGame()
  const s = useGameState()
  return (
    <MissionCard id="modshop" align="end" className="w-full max-w-md">
      <CardHead n="01" title={d.game.modshop.title} sub={d.game.modshop.sub} />
      <div className="mt-5 grid grid-cols-3 gap-2.5">
        {FINISHES.map((f) => {
          const active = s.finish === f
          return (
            <button
              key={f}
              onClick={() => store.set({ finish: f })}
              className={`finish ${active ? "active" : ""}`}
              aria-pressed={active}
            >
              <span className="swatch" style={{ background: FINISH_SWATCH[f] }}>
                {active && <Check className="h-4 w-4 text-white drop-shadow" strokeWidth={3} />}
              </span>
              <span className="font-grotesk text-[11px] font-bold uppercase tracking-[0.15em]">{d.game.modshop.finishes[f]}</span>
            </button>
          )
        })}
      </div>
      <Link href={`/devis?finish=${FINISH_TO_DB[s.finish]}`} className="btn-gta font-grotesk mt-5 inline-flex w-full items-center justify-center gap-2 px-6 py-3.5 text-sm font-black uppercase tracking-[0.15em]">
        {d.game.modshop.cta} · {d.game.modshop.finishes[s.finish]} <ArrowUpRight className="h-4 w-4" />
      </Link>
    </MissionCard>
  )
}

/* ── 02 · SHOWROOM (gallery) ───────────────────────────────── */
type Item = { src: string; title: string; category: string }
const FALLBACK: Item[] = [
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT%20Image%20Oct%2011%2C%202025%2C%2008_29_53%20PM-hUejUq3d0nXaaKAyF0L9FSekPmL4Ig.png", title: "Audi Quattro Custom Wrap", category: "Full Wrap" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-removebg-preview-2WwTlSGo86ZncwUDeV4lVmSzH9udDe.png", title: "Mercedes C63 AMG", category: "Chrome Delete" },
  { src: "https://i.ibb.co/fzqbx8FM/Fd9axep.png", title: "Custom Motorcycle", category: "Custom Graphics" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/maxresdefault-removebg-preview-lsfyRkeoUie5oMXU2Jo2ZSjcDLT2Gc.png", title: "Audi SUV Wrap", category: "Full Wrap" },
  { src: "https://i.ibb.co/jkF0zZMY/KXSY01-F-1.gif", title: "LED Ambient Lighting", category: "Interior Customization" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/golf8-gtd-XUnAKwV4NRrrdrUgg147gbVjWcal1x.jpeg", title: "VW Golf 8 GTD - Full Wrap & Wheel Paint", category: "Full Wrap" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/seat-leon-fr-SdVctfkoagPKwZdbSBmPsanDJlV3Rz.jpeg", title: "Seat Leon FR - Full Wrap", category: "Full Wrap" },
]

export function Showroom() {
  const { d } = useLanguage()
  const [projects, setProjects] = useState<Project[] | null>(null)
  const [filter, setFilter] = useState("All")
  const [lb, setLb] = useState<number | null>(null)

  useEffect(() => {
    supabase
      .from("projects")
      .select("id, title, image_url, finish, car_type")
      .eq("is_published", true)
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: false })
      .then(({ data, error }) => setProjects(!error && data ? (data as Project[]) : []))
  }, [])

  const usingDb = !!projects && projects.length > 0
  const items: Item[] = usingDb ? projects!.map((p) => ({ src: p.image_url || "/placeholder.svg", title: p.title, category: p.finish })) : FALLBACK
  const label = (c: string) => (usingDb ? finishLabel(c) : (d.gallery.categories[c] ?? c))
  const filters = ["All", ...Array.from(new Set(items.map((i) => i.category)))]
  const list = filter === "All" ? items : items.filter((i) => i.category === filter)

  useEffect(() => {
    if (lb === null) return
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLb(null)
      if (e.key === "ArrowRight") setLb((p) => (p === null ? p : (p + 1) % list.length))
      if (e.key === "ArrowLeft") setLb((p) => (p === null ? p : (p - 1 + list.length) % list.length))
    }
    window.addEventListener("keydown", k)
    return () => window.removeEventListener("keydown", k)
  }, [lb, list.length])

  return (
    <>
      <MissionCard id="showroom" align="center" valign="top" className="w-full max-w-5xl">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <CardHead n="02" title={d.game.showroom.title} sub={d.game.showroom.sub} />
          <div className="flex flex-wrap gap-1.5">
            {filters.map((f) => (
              <button key={f} onClick={() => setFilter(f)} className={`chip ${filter === f ? "active" : ""}`}>
                {f === "All" ? d.gallery.filterAll : label(f)}
              </button>
            ))}
          </div>
        </div>

        <div className="turntable mt-5 -mx-5 px-5" dir="ltr">
          {list.map((it, i) => (
            <button key={it.src + i} onClick={() => setLb(i)} className="tt-card group">
              <span className="tt-frame">
                <img src={it.src || "/placeholder.svg"} alt={it.title} loading={i < 4 ? "eager" : "lazy"} />
              </span>
              <span className="tt-base" aria-hidden="true" />
              <span className="mt-3 block text-start">
                <span className="font-grotesk block text-[10px] font-bold uppercase tracking-[0.25em] text-accent">{label(it.category)}</span>
                <span className="font-grotesk block text-sm font-black uppercase leading-tight text-white">{it.title}</span>
              </span>
            </button>
          ))}
        </div>

        <div className="mt-4 flex justify-end">
          <Link href="/realisations" className="btn-ghost font-grotesk inline-flex items-center gap-2 px-5 py-2.5 text-xs font-black uppercase tracking-[0.15em] text-white">
            {d.game.showroom.all} <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </MissionCard>

      {lb !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setLb(null)}>
          <button className="lb-btn absolute top-4 right-4" aria-label="Close" onClick={() => setLb(null)}><X className="h-5 w-5" /></button>
          <button className="lb-btn absolute left-3 top-1/2 -translate-y-1/2" aria-label="Prev" onClick={(e) => { e.stopPropagation(); setLb((p) => (p === null ? p : (p - 1 + list.length) % list.length)) }}><ChevronLeft className="h-6 w-6" /></button>
          <button className="lb-btn absolute right-3 top-1/2 -translate-y-1/2" aria-label="Next" onClick={(e) => { e.stopPropagation(); setLb((p) => (p === null ? p : (p + 1) % list.length)) }}><ChevronRight className="h-6 w-6" /></button>
          <figure onClick={(e) => e.stopPropagation()} className="lb-fig">
            <img src={list[lb].src} alt={list[lb].title} />
            <figcaption>
              <div className="font-grotesk text-[11px] font-black tracking-[0.35em] text-gold">{d.game.showroom.passed}</div>
              <div className="font-grotesk text-2xl md:text-4xl font-black italic uppercase text-white">{list[lb].title}</div>
              <div className="font-grotesk text-xs text-white/60">{label(list[lb].category)} · {lb + 1}/{list.length}</div>
            </figcaption>
          </figure>
        </div>
      )}
    </>
  )
}

/* ── 03 · CREW (about) ─────────────────────────────────────── */
export function Crew() {
  const { d } = useLanguage()
  return (
    <MissionCard id="crew" align="start" className="w-full max-w-2xl">
      <CardHead n="03" title={d.game.crew.title} sub={d.game.crew.sub} />
      <p className="font-grotesk mt-5 text-xl md:text-2xl font-bold leading-tight text-white">
        {d.about.leadPre}
        <span className="gta-text">{d.about.leadHighlight}</span>.
      </p>
      <div className="mt-4 grid gap-3 text-[15px] leading-relaxed text-white/75">
        <p>{d.about.para2}</p>
        <p>{d.about.para3}</p>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-2.5">
        <StatCard v="500+" l={d.about.statCars} />
        <StatCard v="10+" l={d.about.statYears} />
        <div className="stat">
          <div className="flex gap-0.5 text-gold">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-4 w-4 fill-current" />)}</div>
          <div className="font-grotesk mt-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-white/70">{d.about.statSatisfaction}</div>
        </div>
      </div>
    </MissionCard>
  )
}

/* ── 04 · PHONE (contact) ──────────────────────────────────── */
export function PhoneCall() {
  const { d } = useLanguage()
  const contacts = [
    { href: "tel:+212609544774", icon: Phone, t: d.contact.callUs, v: "+212 609 544 774", c: "#3fe0ff" },
    { href: "tel:+212620050948", icon: Phone, t: d.contact.callUs, v: "+212 620 050 948", c: "#ffd23f" },
    { href: "https://www.instagram.com/carbonmaroc/", icon: Instagram, t: d.contact.instagram, v: "@carbonmaroc", c: "#ff2a8a", ext: true },
    { href: "https://maps.app.goo.gl/3hqaft64YaUZbCyd9", icon: MapPin, t: d.contact.location, v: d.contact.locationValue, c: "#ff8140", ext: true },
  ]
  return (
    <MissionCard id="phone" align="center" className="w-full max-w-sm !p-0 overflow-hidden">
      <div className="call">
        <div className="call-avatar">
          <span className="font-grotesk text-2xl font-black italic gta-text">CM</span>
        </div>
        <div className="font-grotesk mt-3 text-2xl font-black italic uppercase tracking-tight text-white">Carbon Maroc</div>
        <div className="blackletter text-lg text-white/70 -mt-1">Casa Blanca</div>
        <div className="font-grotesk mt-2 text-[11px] font-bold tracking-[0.3em] text-accent call-pulse">{d.game.phone.incoming}</div>
        <p className="mt-3 text-sm text-white/70">{d.contact.subtitle}</p>

        <div className="mt-6 grid grid-cols-3 gap-3">
          <a href="#spawn" className="call-btn bg-white/10 text-white/80" aria-label={d.game.phone.decline}>
            <PhoneOff className="h-5 w-5" />
            <span>{d.game.phone.decline}</span>
          </a>
          <a href="https://wa.me/212604393431" target="_blank" rel="noopener noreferrer" className="call-btn ring bg-[#25D366] text-[#06041a]">
            <MessageCircle className="h-6 w-6" />
            <span>{d.game.phone.accept}</span>
          </a>
          <a href="tel:+212609544774" className="call-btn bg-[#3fe0ff] text-[#06041a]">
            <Phone className="h-5 w-5" />
            <span>{d.game.phone.call}</span>
          </a>
        </div>
      </div>
      <div className="border-t border-white/10 bg-[#06041a]/60 p-3">
        <div className="font-grotesk px-2 pb-2 text-[10px] font-bold tracking-[0.3em] text-white/50">{d.game.phone.contacts}</div>
        <ul className="space-y-1">
          {contacts.map((c) => (
            <li key={c.href + c.v}>
              <a href={c.href} target={c.ext ? "_blank" : undefined} rel={c.ext ? "noopener noreferrer" : undefined} className="contact-row group">
                <span className="grid h-9 w-9 place-items-center rounded-lg" style={{ background: `${c.c}22`, color: c.c }}><c.icon className="h-4 w-4" /></span>
                <span className="min-w-0 flex-1">
                  <span className="font-grotesk block text-[11px] font-bold uppercase tracking-[0.15em] text-white">{c.t}</span>
                  <span className="block truncate text-xs text-white/60" dir="ltr">{c.v}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-white/30 group-hover:text-white" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </MissionCard>
  )
}

/* ── CREDITS (footer) ──────────────────────────────────────── */
export function Credits() {
  const { d } = useLanguage()
  const links = [
    { href: "/realisations", l: d.nav.gallery }, { href: "/devis", l: d.nav.devis }, { href: "/rendez-vous", l: d.nav.rdv },
    { href: "/login", l: "Connexion" },
  ]
  return (
    <footer className="relative z-10 bg-[#06041a] border-t border-white/10">
      <div className="gta-line" />
      <div className="container mx-auto px-4 lg:px-10 py-10 grid gap-8 md:grid-cols-3 items-start">
        <div>
          <div className="font-grotesk text-[11px] font-bold tracking-[0.35em] text-gold">{d.game.credits.title}</div>
          <div className="font-grotesk mt-2 text-3xl font-black italic uppercase tracking-tight text-white">Carbon Maroc</div>
          <div className="blackletter text-xl gta-text -mt-1">Casa Blanca</div>
          <p className="mt-3 max-w-sm text-sm text-white/60">{d.footer.tagline}</p>
        </div>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-2 md:pt-6">
          {links.map((x) => (
            <li key={x.href}><Link href={x.href} className="font-grotesk animated-underline text-sm font-bold uppercase tracking-[0.15em] text-white/80 hover:text-white">{x.l}</Link></li>
          ))}
          {d.footer.servicesList.map((s) => <li key={s} className="text-sm text-white/50">{s}</li>)}
        </ul>
        <div className="md:pt-6 text-sm text-white/60 space-y-2">
          <a href="tel:+212609544774" className="block hover:text-white" dir="ltr">+212 609 544 774</a>
          <a href="mailto:soufianeharkati8@gmail.com" className="block hover:text-white break-all">soufianeharkati8@gmail.com</a>
          <a href="https://www.instagram.com/carbonmaroc/" target="_blank" rel="noopener noreferrer" className="block hover:text-white">@carbonmaroc</a>
        </div>
      </div>
      <div className="container mx-auto px-4 lg:px-10 pb-32 lg:pb-28 flex flex-col md:flex-row justify-between gap-2 text-xs text-white/40">
        <span>© {new Date().getFullYear()} Carbon Maroc. {d.footer.rights}</span>
        <span className="font-grotesk font-bold tracking-[0.2em]">{d.game.credits.made}</span>
      </div>
    </footer>
  )
}

/* ── bits ──────────────────────────────────────────────────── */
function CardHead({ n, title, sub }: { n: string; title: string; sub: string }) {
  return (
    <div>
      <div className="font-grotesk flex items-center gap-2 text-[11px] font-bold tracking-[0.35em] text-gold">
        <span className="h-[2px] w-6 bg-[image:var(--gta-warm)]" /> {n}
      </div>
      <h2 className="font-grotesk mt-1 text-4xl md:text-5xl font-black italic uppercase tracking-tight text-white leading-none">{title}</h2>
      <p className="mt-2 text-sm md:text-[15px] text-white/70">{sub}</p>
    </div>
  )
}
function StatCard({ v, l }: { v: string; l: string }) {
  return (
    <div className="stat">
      <div className="font-grotesk text-3xl font-black italic gta-text leading-none">{v}</div>
      <div className="font-grotesk mt-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-white/70">{l}</div>
    </div>
  )
}
