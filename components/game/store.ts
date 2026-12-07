"use client"

import { createContext, useContext, useSyncExternalStore } from "react"

/* ────────────────────────────────────────────────────────────────
   Game state for the home page. Two stores:
   - `store`  : rare changes (time of day, finish, station, pause…) → React
   - `motion` : per-frame values (worldX, velocity…) → mutated in a rAF loop,
                consumed by DOM refs, never through React render.
   ──────────────────────────────────────────────────────────────── */

export type TimeKey = "dawn" | "day" | "golden" | "night"
export type FinishKey = "mat" | "satin" | "gloss" | "chrome" | "carbon" | "vice"
export const TIMES: TimeKey[] = ["dawn", "day", "golden", "night"]
export const FINISHES: FinishKey[] = ["mat", "satin", "gloss", "chrome", "carbon", "vice"]
/** Game finish → quote_requests.finish value (see FINISH_OPTIONS in lib/supabase/types). */
export const FINISH_TO_DB: Record<FinishKey, string> = { mat: "mat", satin: "satin", gloss: "brillant", chrome: "chrome", carbon: "carbone", vice: "metallise" }

export const SECTIONS = ["spawn", "modshop", "showroom", "crew", "phone"] as const
export type SectionKey = (typeof SECTIONS)[number]

/** Each section is this many viewport heights tall; the card inside is sticky for 1vh. */
export const SECTION_VH = 1.7
/** World pixels (near layer) travelled per scrolled pixel. */
export const WORLD_SPEED = 1.15

export interface Palette {
  skyTop: string
  skyMid: string
  skyBot: string
  haze: string
  sun: string
  sunX: number // 0..1 of viewBox width
  sunY: number // 0..1 of sky height
  sunR: number
  moon: boolean
  far: string
  mid: string
  near: string
  road: string
  lane: string
  lights: 0 | 1
  stars: 0 | 1
  windowLit: string
  ambient: string // overlay colour multiplied on the car
}

export const PALETTES: Record<TimeKey, Palette> = {
  dawn: {
    skyTop: "#1b1440", skyMid: "#6b2f6f", skyBot: "#ff9c7a", haze: "#ffb48c",
    sun: "#ffd9a0", sunX: 0.22, sunY: 0.74, sunR: 90, moon: false,
    far: "#2a1f4e", mid: "#1d163b", near: "#120d2a", road: "#171325", lane: "#ffd23f",
    lights: 0, stars: 0, windowLit: "#ffd9a0", ambient: "rgba(255,170,140,0.08)",
  },
  day: {
    skyTop: "#2d7bd8", skyMid: "#63b4f0", skyBot: "#dff3ff", haze: "#ffffff",
    sun: "#fff6c9", sunX: 0.6, sunY: 0.34, sunR: 70, moon: false,
    far: "#8fb6d6", mid: "#56779a", near: "#2b3b52", road: "#3b3f4b", lane: "#fff1a8",
    lights: 0, stars: 0, windowLit: "#dfefff", ambient: "rgba(255,255,255,0.0)",
  },
  golden: {
    skyTop: "#2b1655", skyMid: "#b8307a", skyBot: "#ff9a3d", haze: "#ffb86b",
    sun: "#ffde6a", sunX: 0.68, sunY: 0.78, sunR: 120, moon: false,
    far: "#3a1b5c", mid: "#24123f", near: "#140b28", road: "#181126", lane: "#ffd23f",
    lights: 1, stars: 0, windowLit: "#ffd23f", ambient: "rgba(255,120,80,0.10)",
  },
  night: {
    skyTop: "#04030f", skyMid: "#130c33", skyBot: "#3a1250", haze: "#ff2a8a",
    sun: "#e9ecff", sunX: 0.78, sunY: 0.26, sunR: 48, moon: true,
    far: "#15102c", mid: "#0e0a22", near: "#07051a", road: "#0b0919", lane: "#ffd23f",
    lights: 1, stars: 1, windowLit: "#ffd23f", ambient: "rgba(60,30,120,0.18)",
  },
}

/** Casablanca local hour → time key. */
export function timeFromClock(now = new Date()): TimeKey {
  let h = now.getHours()
  try {
    h = Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hour12: false, timeZone: "Africa/Casablanca" }).format(now))
  } catch {}
  if (h >= 5 && h < 8) return "dawn"
  if (h >= 8 && h < 17) return "day"
  if (h >= 17 && h < 20) return "golden"
  return "night"
}

export const STATIONS = [
  { name: "VICE CASA FM", freq: "97.4", genre: "Synth · Raï" },
  { name: "CORNICHE RADIO", freq: "101.1", genre: "Chaabi · House" },
  { name: "DERB SULTAN", freq: "89.9", genre: "Trap Maroc" },
  { name: "AIN DIAB LO-FI", freq: "104.6", genre: "Chill · Gnawa" },
  { name: "FLASH CASA", freq: "92.3", genre: "Classics" },
]

export interface GameState {
  time: TimeKey
  finish: FinishKey
  station: number
  billboard: number
  seed: number
  paused: boolean
  section: SectionKey
  ready: boolean // client has mounted & randomised
}

export interface Motion {
  scrollY: number
  worldX: number
  velocity: number
  progress: number // 0..1 over the whole page
  vh: number
  vw: number
  portrait: boolean
  t: number // seconds since start
}

type Listener = () => void

export function createGameStore(initial: GameState) {
  let state = initial
  const listeners = new Set<Listener>()
  return {
    get: () => state,
    set: (patch: Partial<GameState> | ((s: GameState) => Partial<GameState>)) => {
      const p = typeof patch === "function" ? patch(state) : patch
      state = { ...state, ...p }
      listeners.forEach((l) => l())
    },
    subscribe: (l: Listener) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
  }
}
export type GameStore = ReturnType<typeof createGameStore>

export function createMotion(): Motion & { subscribe: (fn: (m: Motion) => void) => () => void; emit: () => void } {
  const frameListeners = new Set<(m: Motion) => void>()
  const m = {
    scrollY: 0, worldX: 0, velocity: 0, progress: 0, vh: 900, vw: 1600, portrait: false, t: 0,
    subscribe(fn: (m: Motion) => void) {
      frameListeners.add(fn)
      return () => frameListeners.delete(fn)
    },
    emit() {
      frameListeners.forEach((fn) => fn(m))
    },
  }
  return m
}
export type MotionStore = ReturnType<typeof createMotion>

export const GameContext = createContext<{ store: GameStore; motion: MotionStore } | null>(null)

export function useGame() {
  const ctx = useContext(GameContext)
  if (!ctx) throw new Error("useGame outside <Game>")
  return ctx
}

export function useGameState(): GameState {
  const { store } = useGame()
  return useSyncExternalStore(store.subscribe, store.get, store.get)
}

/** Seeded PRNG (mulberry32) so random scenery is stable for a visit. */
export function rng(seed: number) {
  let a = seed >>> 0
  return () => {
    a += 0x6d2b79f5
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/* Scene geometry (SVG user units). Landscape viewBox is 1600×900; portrait crops the middle. */
export const VB = { w: 1600, h: 900 }
export const HORIZON = 690 // sidewalk top
export const ROAD_TOP = 724
export function viewBox(portrait: boolean) {
  return portrait ? { x: 480, w: 640 } : { x: 0, w: 1600 }
}
/** Screen x of the car centre in viewBox units. */
export function carX(portrait: boolean) {
  const vb = viewBox(portrait)
  return vb.x + vb.w * (portrait ? 0.5 : 0.42)
}
/** Where a location's centre should be when its section card is centred on screen. */
export function locationTargetX(portrait: boolean) {
  const vb = viewBox(portrait)
  return vb.x + vb.w * (portrait ? 0.5 : 0.62)
}
/** World x (near layer) of location i, given viewport height. */
export function locationWorldX(i: number, vh: number, portrait: boolean) {
  const scrollAtCentre = i * vh * SECTION_VH + vh * 0.35
  return scrollAtCentre * WORLD_SPEED + locationTargetX(portrait)
}
