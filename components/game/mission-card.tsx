"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { SECTION_VH, type SectionKey } from "./store"

/**
 * A "location" on the drive. The section is tall (SECTION_VH viewports) so
 * the world keeps moving while the card stays sticky; the card slams in
 * once the section is reached.
 */
export function MissionCard({
  id,
  children,
  align = "start",
  bare = false,
  valign = "center",
  className = "",
}: {
  id: SectionKey
  children: ReactNode
  align?: "start" | "end" | "center"
  bare?: boolean
  valign?: "center" | "top"
  className?: string
}) {
  const ref = useRef<HTMLElement>(null)
  const [on, setOn] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => setOn(e.isIntersecting),
      { rootMargin: "-20% 0px -20% 0px", threshold: 0.01 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const justify = align === "end" ? "lg:justify-end" : align === "center" ? "lg:justify-center" : "lg:justify-start"

  return (
    <section id={id} ref={ref} style={{ height: `${SECTION_VH * 100}svh` }} className="relative">
      <div className={`sticky top-0 h-[100svh] flex items-start ${valign === "top" ? "" : "lg:items-center"} ${justify} px-4 pt-24 pb-28 lg:px-10 lg:py-28`}>
        <div className={`mission ${on ? "in" : ""} ${bare ? "" : "mission-card"} ${className}`}>{children}</div>
      </div>
    </section>
  )
}
