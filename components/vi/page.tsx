"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import "./vi.css"

/* ── helpers ────────────────────────────────────────────── */
const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 80)
    f()
    window.addEventListener("scroll", f, { passive: true })
    return () => window.removeEventListener("scroll", f)
  }, [])
  return (
    <header className={`vi-nav ${scrolled ? "scrolled" : ""}`}>
      <a href="#top" className="mark" aria-label="VI">VI</a>
      <div className="right">
        <a href="#buy" className="btn pink sm">Buy Now</a>
        <button className="burger" aria-label="Menu"><i /><i /><i /></button>
      </div>
    </header>
  )
}

/* ── sections ───────────────────────────────────────────── */
function Hero() {
  return (
    <section className="vi-hero" id="top">
      <img className="bg" src="/vi/hero.jpg" alt="" />
      <div className="inner">
        <img className="logo" src="/vi/logo.png" alt="Grand Theft Auto VI" />
        <h4>Now Available</h4>
        <a href="#buy" className="btn pink">Buy Now</a>
      </div>
    </section>
  )
}

function Trailer({ img, title, label = "Watch" }: { img: string; title: string; label?: string }) {
  return (
    <Reveal>
      <div className="vi-card trailer" role="button" tabIndex={0}>
        <img className="bg" src={img} alt="" />
        <div className="scrim" />
        <span className="play" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z" /></svg>
        </span>
        <div className="cap">
          <h2 className="display">{title}</h2>
          <p>{label}</p>
        </div>
      </div>
    </Reveal>
  )
}

function Feature({
  img, eyebrow, title, text, cta, tone = "lime", side = "right",
}: { img: string; eyebrow?: string; title: ReactNode; text: string; cta: string; tone?: "lime" | "pink" | "peach"; side?: "right" | "left" | "bottom" }) {
  return (
    <Reveal>
      <article className={`vi-card feature ${side}`}>
        <img className="bg" src={img} alt="" />
        <div className="scrim" />
        <div className="copy">
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h4 className="display">{title}</h4>
          <p>{text}</p>
          <a href="#" className={`btn ${tone}`}>{cta} <Arrow /></a>
        </div>
      </article>
    </Reveal>
  )
}

function Ultimate() {
  return (
    <Reveal>
      <article className="vi-card ultimate">
        <img className="bg" src="/vi/ultimate-bg2.jpg" alt="" />
        <div className="scrim" />
        <div className="art">
          <span className="label">Ultimate Edition</span>
          <img className="key" src="/vi/key-art.jpg" alt="Grand Theft Auto VI Ultimate Edition" />
        </div>
        <div className="copy">
          <h4 className="display">Ultimate<br />Edition</h4>
          <p>An exclusive collection of items threaded across all aspects of Jason and Lucia’s story.</p>
          <a href="#" className="btn peach">Learn More <Arrow /></a>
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
  return (
    <section className="story wrap">
      <Reveal>
        <h4>Vice City, USA.</h4>
        <p>
          Jason and Lucia have always known the deck is stacked against them. But when an easy score goes wrong, they find
          themselves on the darkest side of the sunniest place in America, in the middle of a criminal conspiracy stretching
          across the state of Leonida — forced to rely on each other more than ever if they want to make it out alive.
        </p>
      </Reveal>
    </section>
  )
}

function Shop() {
  return (
    <section className="wrap" style={{ marginTop: 110 }}>
      <div className="section-head">
        <h4>Shop</h4>
        <a href="#">View All <Arrow /></a>
      </div>
      <div className="shop">
        <Reveal>
          <article className="vi-card">
            <img className="bg" src="/vi/merch.jpg" alt="" />
            <div className="scrim" />
            <div className="copy">
              <span className="eyebrow">Merchandise</span>
              <h4 className="display">Premium apparel, collectibles, and more</h4>
              <a href="#" className="btn pink">Shop Now <Arrow /></a>
            </div>
          </article>
        </Reveal>
        <Reveal>
          <article className="vi-card light">
            <img className="art" src="/vi/poster.jpg" alt="" />
            <div className="copy">
              <span className="eyebrow">Collector’s Box</span>
              <h4 className="display">The Vice City Collection</h4>
              <a href="#" className="btn pink">Explore Now <Arrow /></a>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}

function News() {
  const items = [
    { img: "/vi/merch.jpg", t: "Shop New Additions to the Grand Theft Auto VI Collection at the Rockstar Store", d: "December 3, 2026" },
    { img: "/vi/album.jpg", t: "Grand Theft Auto VI: The Album (Deluxe Edition)", d: "November 23, 2026" },
    { img: "/vi/key-art.jpg", t: "Grand Theft Auto VI Now Available", d: "November 19, 2026" },
  ]
  return (
    <section className="wrap" style={{ marginTop: 110 }}>
      <div className="section-head">
        <h4>Featured News</h4>
        <a href="#">View all <Arrow /></a>
      </div>
      <div className="news">
        {items.map((n) => (
          <Reveal key={n.t}>
            <a href="#">
              <img src={n.img} alt="" />
              <div className="body">
                <h4>{n.t}</h4>
                <p>{n.d}</p>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Footer() {
  const socials = ["X", "Instagram", "YouTube", "TikTok", "Facebook", "Twitch", "Discord"]
  return (
    <footer className="vi-foot wrap">
      <img className="endlogo" src="/vi/logo.png" alt="Grand Theft Auto VI" />
      <div className="propaganda">
        <strong><span className="r">R★</span> Get Rockstar Propaganda</strong>
        <p>Get the latest game announcements, updates on special events and offers, and much more from Rockstar Games.</p>
      </div>
      <div className="social">
        {socials.map((s) => (
          <a key={s} href="#" aria-label={s}>
            <svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="9" opacity=".9" /></svg>
          </a>
        ))}
      </div>
      <div className="legal">
        {["Corporate", "Privacy", "Cookie Settings", "Cookie Policy", "Legal", "Do Not Sell or Share My Personal Information"].map((l) => (
          <a key={l} href="#">{l}</a>
        ))}
      </div>
      <div className="esrb">
        <div className="box">M</div>
        <div className="rows">
          <div>Blood and Gore, Intense Violence, Mature Humor, Nudity, Strong Language, Strong Sexual Content, Use of Drugs and Alcohol.</div>
          <div>In-Game Purchases.</div>
        </div>
      </div>
    </footer>
  )
}

/* ── page ───────────────────────────────────────────────── */
export function ViPage() {
  return (
    <div className="vi">
      <Nav />
      <Hero />

      <main className="wrap stack" style={{ marginTop: -40 }}>
        <Trailer img="/vi/launch-trailer.jpg" title="Launch Trailer" />
        <Feature img="/vi/extended-look.jpg" title="An Extended Look" text="" cta="Watch" tone="pink" side="bottom" />
      </main>

      <Bleed img="/vi/gallery.jpg" />

      <div className="wrap stack" style={{ marginTop: -80 }}>
        <Ultimate />
        <Feature img="/vi/vintage-pack.jpg" eyebrow="Digital Add-On" title={<>Vintage<br />Vice City Pack</>} text="Purchase this add-on to get unique benefits that flash back to when the neon burned brightest." cta="Learn More" tone="lime" />
      </div>

      <Bleed img="/vi/hero.jpg" />

      <Story />

      <div className="wrap stack">
        <Feature img="/vi/music.jpg" eyebrow="Music" title={<>In-Game Radio,<br />Soundtrack,<br />and Score</>} text="Listen to the Official Score and Soundtrack, plus select in-game radio stations." cta="Explore More" tone="peach" side="left" />
        <Feature img="/vi/extended-look.jpg" eyebrow="Screenshots" title={<>The Launch<br />Gallery</>} text="Get a stunning look inside Leonida with a collection of new screenshots." cta="View All" tone="lime" />
        <Feature img="/vi/launch-trailer.jpg" eyebrow="Downloads" title="Media & Artwork" text="Download and share official videos, screenshots, and more." cta="See All" tone="peach" side="left" />
        <Feature img="/vi/gallery.jpg" eyebrow="People & Places" title="Only in Leonida" text="Vice City, USA. The darkest side of the sunniest place in America." cta="Explore More" tone="pink" />
        <Feature img="/vi/vintage-pack.jpg" eyebrow="GTA+" title="GTA+" text="Members on console get optional benefits for Jason and Lucia." cta="Explore Benefits" tone="peach" side="left" />
      </div>

      <Shop />
      <News />
      <Footer />
    </div>
  )
}
