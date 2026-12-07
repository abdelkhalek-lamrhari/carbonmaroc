"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { useLanguage } from "@/lib/i18n/language-context"

/* Vinyl rolls, left → right across the GTA VI sunset gradient. */
export const ROLLS = [
  { id: "vice-yellow", c: "#ffd23f", n: "Jaune Vice", f: "gloss" },
  { id: "sunset-orange", c: "#ffb347", n: "Orange Sunset", f: "gloss" },
  { id: "coral", c: "#ff8a5c", n: "Corail", f: "satin" },
  { id: "flamingo", c: "#ff6b8a", n: "Flamant", f: "satin" },
  { id: "hot-pink", c: "#ff4fa3", n: "Rose Néon", f: "gloss" },
  { id: "magenta", c: "#e23bbd", n: "Magenta", f: "metallic" },
  { id: "orchid", c: "#b84fe0", n: "Orchidée", f: "metallic" },
  { id: "violet", c: "#8c5cf5", n: "Violet", f: "matte" },
  { id: "indigo", c: "#5f7cff", n: "Indigo", f: "matte" },
  { id: "ocean", c: "#3fb0ff", n: "Océan", f: "satin" },
  { id: "vice-cyan", c: "#3fe0ff", n: "Cyan Vice", f: "chrome" },
] as const

export function Rolls() {
  const { d } = useLanguage()
  const [active, setActive] = useState<number | null>(null)
  const [on, setOn] = useState(false)
  const ref = useRef<HTMLElement>(null)
  const shelf = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setOn(true), io.disconnect()), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // spin the roll caps with scroll
  useEffect(() => {
    const f = () => {
      if (!shelf.current) return
      shelf.current.style.setProperty("--spin", `${window.scrollY * 0.15}deg`)
    }
    f()
    window.addEventListener("scroll", f, { passive: true })
    return () => window.removeEventListener("scroll", f)
  }, [])

  const cur = active !== null ? ROLLS[active] : null
  const finishLabel = (f: string) => d.vi.rolls.finishes[f as keyof typeof d.vi.rolls.finishes] ?? f

  return (
    <section ref={ref} className={`rolls wrap ${on ? "in" : ""}`} id="vinyles">
      <div className="section-head">
        <h4>{d.vi.rolls.title}</h4>
        <span className="rolls-hint">{d.vi.rolls.hint}</span>
      </div>

      <div className="rolls-stage" style={{ ["--accent" as string]: cur?.c ?? "#ff4fa3" }}>
        <div className="rolls-shelf" ref={shelf} onMouseLeave={() => setActive(null)}>
          {ROLLS.map((r, i) => (
            <button
              key={r.id}
              className={`roll ${active === i ? "active" : ""} ${active !== null && active !== i ? "dim" : ""}`}
              style={{ ["--c" as string]: r.c, ["--i" as string]: i, ["--h" as string]: `${78 + ((i * 7) % 3) * 6}%` }}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(active === i ? null : i)}
              aria-pressed={active === i}
              aria-label={`${r.n} · ${finishLabel(r.f)}`}
            >
              <span className="cap"><i /></span>
              <span className="tube"><em>{r.n}</em></span>
              <span className="foot" />
            </button>
          ))}
        </div>

        {/* the unrolled strip */}
        <div className={`strip ${cur ? "out" : ""}`} aria-live="polite">
          <div className="strip-vinyl" />
          {cur && (
            <div className="strip-copy">
              <span className="eyebrow">{finishLabel(cur.f)}</span>
              <h4 className="display">{cur.n}</h4>
              <p>{d.vi.rolls.text}</p>
              <Link href={`/devis?finish=${cur.f === "metallic" ? "metallise" : cur.f === "matte" ? "mat" : cur.f === "gloss" ? "brillant" : cur.f}&color=${encodeURIComponent(cur.n)}`} className="btn pink">
                {d.vi.rolls.cta} <span aria-hidden="true">→</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
