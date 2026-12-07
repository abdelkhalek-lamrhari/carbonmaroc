"use client"

import { useEffect, useMemo, useState } from "react"
import { Stage } from "./stage"
import { Hud } from "./hud"
import { Boot } from "./boot"
import { Spawn, ModShop, Showroom, Crew, PhoneCall, Credits } from "./sections"
import { Grain } from "@/components/gta/scene"
import {
  createGameStore, createMotion, GameContext, FINISHES, SECTIONS, SECTION_VH, STATIONS, WORLD_SPEED,
  timeFromClock, useGameState, type GameState,
} from "./store"

const INITIAL: GameState = {
  time: "golden", finish: "vice", station: 0, billboard: 0, seed: 1, paused: false, section: "spawn", ready: false,
}

export function Game() {
  const store = useMemo(() => createGameStore(INITIAL), [])
  const motion = useMemo(() => createMotion(), [])

  // Randomise once on the client (never on the server → no hydration diff).
  useEffect(() => {
    const seed = (Math.random() * 1e9) >>> 0
    store.set({
      seed,
      time: timeFromClock(),
      station: seed % STATIONS.length,
      billboard: (seed >> 2) % 3,
      finish: FINISHES[(seed >> 5) % FINISHES.length],
      ready: true,
    })
  }, [store])

  // Frame loop: scroll → world. Lerped so the car "drives" instead of teleporting.
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let raf = 0
    let last = performance.now()
    const start = last
    let prevWorld = 0
    const resize = () => {
      motion.vh = window.innerHeight
      motion.vw = window.innerWidth
      motion.portrait = window.innerWidth < window.innerHeight * 0.95
    }
    resize()
    window.addEventListener("resize", resize)
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      motion.t = (now - start) / 1000
      motion.scrollY = window.scrollY
      const target = motion.scrollY * WORLD_SPEED
      motion.worldX = reduced ? target : motion.worldX + (target - motion.worldX) * Math.min(1, dt * 7)
      motion.velocity = motion.worldX - prevWorld
      prevWorld = motion.worldX
      const max = Math.max(1, document.documentElement.scrollHeight - motion.vh)
      motion.progress = Math.min(1, motion.scrollY / max)
      motion.emit()

      const idx = Math.max(0, Math.min(SECTIONS.length - 1, Math.floor((motion.scrollY + motion.vh * 0.45) / (motion.vh * SECTION_VH))))
      const key = SECTIONS[idx]
      if (store.get().section !== key) store.set({ section: key })
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", resize)
    }
  }, [motion, store])

  return (
    <GameContext.Provider value={{ store, motion }}>
      <Shell />
    </GameContext.Provider>
  )
}

function Shell() {
  const s = useGameState()
  const [boot, setBoot] = useState<boolean | null>(null)

  useEffect(() => {
    if (!s.ready) return
    let show = true
    try {
      show = !sessionStorage.getItem("cm_booted")
      sessionStorage.setItem("cm_booted", "1")
    } catch {}
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) show = false
    setBoot(show)
  }, [s.ready])

  // lock scroll during boot / pause
  useEffect(() => {
    const lock = boot === true || s.paused
    document.documentElement.style.overflow = lock ? "hidden" : ""
    return () => {
      document.documentElement.style.overflow = ""
    }
  }, [boot, s.paused])

  return (
    <main className="game">
      {s.ready && <Stage />}
      <div className="relative z-10">
        <Spawn />
        <ModShop />
        <Showroom />
        <Crew />
        <PhoneCall />
        <Credits />
      </div>
      <Hud />
      <Grain />
      {boot === true && <Boot onDone={() => setBoot(false)} />}
    </main>
  )
}
