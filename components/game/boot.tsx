"use client"

import { useEffect, useState } from "react"
import { useLanguage } from "@/lib/i18n/language-context"
import { CarSvg } from "./car"
import { FINISHES, useGameState } from "./store"

/** GTA-style loading screen. Shows once per session, auto-dismisses, click to skip. */
export function Boot({ onDone }: { onDone: () => void }) {
  const { d } = useLanguage()
  const s = useGameState()
  const [p, setP] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const tip = d.game.boot.tips[s.seed % d.game.boot.tips.length]
  const art = s.seed % 3
  const finish = FINISHES[(s.seed >> 3) % FINISHES.length]

  useEffect(() => {
    const start = performance.now()
    let raf = 0
    const tick = (t: number) => {
      const x = Math.min(1, (t - start) / 1900)
      setP(x)
      if (x < 1) raf = requestAnimationFrame(tick)
      else finish_()
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const finish_ = () => {
    if (leaving) return
    setLeaving(true)
    setTimeout(onDone, 420)
  }

  return (
    <div className={`boot ${leaving ? "leave" : ""}`} onClick={finish_} role="status">
      <div className="boot-art">
        {art === 0 && (
          <div className="boot-panel gradient-bg">
            <CarSvg id="boot-car" finish={finish} lightsOn className="absolute bottom-[8%] left-1/2 w-[86%] -translate-x-1/2 drop-shadow-[0_30px_40px_rgba(0,0,0,.6)]" />
            <div className="absolute inset-x-0 top-6 text-center">
              <div className="blackletter text-5xl md:text-7xl text-white drop-shadow-[0_4px_0_#06041a]">Casa Blanca</div>
            </div>
          </div>
        )}
        {art === 1 && (
          <div className="boot-panel" style={{ background: "linear-gradient(160deg,#ffd23f,#ff8140 40%,#ff2a8a)" }}>
            <div className="absolute inset-0 grid place-items-center p-6 text-center">
              <div>
                <div className="font-grotesk text-6xl md:text-8xl font-black italic leading-[0.85] text-[#06041a]">WRAP<br />IT.</div>
                <div className="blackletter mt-3 text-3xl text-[#06041a]/80">Carbon Maroc</div>
              </div>
            </div>
          </div>
        )}
        {art === 2 && (
          <div className="boot-panel bg-[#06041a]">
            <div className="absolute inset-0 grid place-items-center">
              <div className="text-center">
                <div className="font-grotesk text-7xl md:text-9xl font-black italic leading-none gta-text">CM</div>
                <div className="font-grotesk mt-2 text-xs font-bold tracking-[0.5em] text-white/70">CASABLANCA</div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="boot-footer">
        <div className="font-grotesk text-[11px] font-bold tracking-[0.35em] text-white/70">{d.game.boot.loading}</div>
        <div className="boot-bar"><i style={{ transform: `scaleX(${p})` }} /></div>
        <p className="font-grotesk mt-3 max-w-md text-sm text-white/80">{tip}</p>
        <p className="font-grotesk mt-1 text-[11px] text-white/40">{d.game.boot.skip}</p>
      </div>
    </div>
  )
}
