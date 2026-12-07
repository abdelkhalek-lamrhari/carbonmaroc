"use client"

import { useEffect, useState } from "react"

/**
 * Opening sequence (once per session, click/key to skip):
 *  0.0s  black
 *  0.4s  five wanted-level stars light up one by one
 *  2.1s  stars lift, CM logo slams in over the sunset
 *  3.4s  tagline
 *  4.4s  overlay dissolves into the hero
 */
const TOTAL = 4800

export function Intro() {
  const [show, setShow] = useState(false)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    let on = true
    try {
      on = !sessionStorage.getItem("cm_intro")
      sessionStorage.setItem("cm_intro", "1")
    } catch {}
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) on = false
    setShow(on)
  }, [])

  useEffect(() => {
    if (!show) return
    document.documentElement.style.overflow = "hidden"
    const t = setTimeout(end, TOTAL)
    const key = () => end()
    window.addEventListener("keydown", key)
    return () => {
      clearTimeout(t)
      window.removeEventListener("keydown", key)
      document.documentElement.style.overflow = ""
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [show])

  function end() {
    setLeaving(true)
    setTimeout(() => setShow(false), 900)
  }

  if (!show) return null
  return (
    <div className={`intro ${leaving ? "leave" : ""}`} onClick={end} role="presentation">
      <img className="intro-bg" src="/vi/casa-sunset.jpg" alt="" />
      <div className="intro-stars" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <svg key={i} viewBox="0 0 24 24" style={{ animationDelay: `${0.4 + i * 0.32}s` }}>
            <path d="M12 2l2.9 6.6 7.1.7-5.4 4.8 1.6 7L12 17.4 5.8 21l1.6-7L2 9.3l7.1-.7z" />
          </svg>
        ))}
      </div>
      <img className="intro-logo" src="/brand/cm-logo.png" alt="Carbon Maroc" />
      <div className="intro-tag">Casablanca · Covering & personnalisation</div>
      <div className="intro-skip">Appuie pour passer</div>
    </div>
  )
}
