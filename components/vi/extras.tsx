"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { useLanguage } from "@/lib/i18n/language-context"

const WA = "https://wa.me/212604393431"

/* ── Before / After drag slider ─────────────────────────── */
export function BeforeAfter() {
  const { d } = useLanguage()
  const ref = useRef<HTMLDivElement>(null)
  const [x, setX] = useState(55)
  const drag = useRef(false)

  const set = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    setX(Math.max(2, Math.min(98, ((clientX - r.left) / r.width) * 100)))
  }
  useEffect(() => {
    const up = () => (drag.current = false)
    const mv = (e: PointerEvent) => drag.current && set(e.clientX)
    window.addEventListener("pointerup", up)
    window.addEventListener("pointermove", mv)
    return () => {
      window.removeEventListener("pointerup", up)
      window.removeEventListener("pointermove", mv)
    }
  }, [])

  return (
    <section className="wrap" style={{ marginTop: 110 }} id="avant-apres">
      <div className="section-head">
        <h4>{d.vi.ba.title}</h4>
        <span className="rolls-hint">{d.vi.ba.hint}</span>
      </div>
      <div
        ref={ref}
        className="ba vi-card"
        style={{ ["--x" as string]: `${x}%` }}
        onPointerDown={(e) => {
          drag.current = true
          set(e.clientX)
        }}
        role="slider"
        aria-valuenow={Math.round(x)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={d.vi.ba.title}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") setX((v) => Math.max(2, v - 4))
          if (e.key === "ArrowRight") setX((v) => Math.min(98, v + 4))
        }}
      >
        <img className="ba-after" src="/vi/owner-amg.jpg" alt={d.vi.ba.after} draggable={false} />
        <img className="ba-before" src="/vi/owner-amg.jpg" alt={d.vi.ba.before} draggable={false} />
        <span className="ba-tag l">{d.vi.ba.before}</span>
        <span className="ba-tag r">{d.vi.ba.after}</span>
        <div className="ba-handle">
          <i />
          <b>⟨ ⟩</b>
        </div>
      </div>
    </section>
  )
}

/* ── Process: 4 "missions" ──────────────────────────────── */
export function Process() {
  const { d } = useLanguage()
  const ref = useRef<HTMLElement>(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setOn(true), io.disconnect()), { threshold: 0.2 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const tones = ["#ffd23f", "#ff6b8a", "#b84fe0", "#3fe0ff"]
  return (
    <section ref={ref} className={`wrap process ${on ? "in" : ""}`} style={{ marginTop: 110 }} id="process">
      <div className="section-head">
        <h4>{d.vi.process.title}</h4>
        <Link href="/rendez-vous">{d.vi.process.cta} <span aria-hidden="true">→</span></Link>
      </div>
      <ol className="missions">
        {d.vi.process.steps.map((s, i) => (
          <li key={s.t} className="mission" style={{ ["--t" as string]: tones[i], ["--i" as string]: i }}>
            <div className="m-head">
              <span className="m-num display">{String(i + 1).padStart(2, "0")}</span>
              <span className="m-stars" aria-hidden="true">{"★".repeat(i + 2)}</span>
            </div>
            <h4 className="display">{s.t}</h4>
            <p>{s.d}</p>
            <span className="m-meta">{s.m}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}

/* ── FAQ ────────────────────────────────────────────────── */
export function Faq() {
  const { d } = useLanguage()
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section className="wrap" style={{ marginTop: 110 }} id="faq">
      <div className="section-head">
        <h4>{d.vi.faq.title}</h4>
      </div>
      <div className="faq">
        {d.vi.faq.items.map((q, i) => (
          <div key={q.q} className={`faq-item ${open === i ? "open" : ""}`}>
            <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
              <span>{q.q}</span>
              <i aria-hidden="true">+</i>
            </button>
            <div className="faq-a"><p>{q.a}</p></div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ── Floating WhatsApp ─────────────────────────────────── */
export function WaFab() {
  const { d } = useLanguage()
  return (
    <a href={WA} target="_blank" rel="noopener noreferrer" className="wa-fab" aria-label="WhatsApp">
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.1 14.9l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 0 1 12 4zm-3 4.5c-.2 0-.5 0-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.2 5 4.4 2.5 1 3 .8 3.5.7.5 0 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4l-.5-.3-1.8-.9c-.2-.1-.4-.1-.6.1l-.8 1c-.2.2-.3.2-.6.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.4 0-.5.2-.7l.5-.6.3-.5v-.5l-.8-2c-.2-.5-.4-.4-.6-.4H9z" /></svg>
      <span>{d.vi.foot.whatsapp}</span>
    </a>
  )
}
