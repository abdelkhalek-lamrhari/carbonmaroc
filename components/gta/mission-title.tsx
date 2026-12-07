"use client"

/**
 * Section header in the style of a GTA mission title card:
 * small eyebrow label, then a huge skewed two-tone headline.
 */
export function MissionTitle({
  eyebrow,
  line1,
  line2,
  align = "start",
  className = "",
}: {
  eyebrow?: string
  line1: string
  line2?: string
  align?: "start" | "center"
  className?: string
}) {
  const center = align === "center"
  return (
    <div className={`${center ? "text-center items-center" : "text-start items-start"} flex flex-col gap-4 ${className}`}>
      {eyebrow && (
        <span className="inline-flex items-center gap-3 font-display text-sm md:text-base tracking-[0.35em] text-white/80">
          <span className="h-[3px] w-8 rounded-full bg-[image:var(--gta-gradient)]" />
          {eyebrow}
          {center && <span className="h-[3px] w-8 rounded-full bg-[image:var(--gta-gradient)]" />}
        </span>
      )}
      <h2 className="mission-title text-[clamp(3.25rem,10vw,9rem)]">
        <span className="block text-white">{line1}</span>
        {line2 && <span className="block gta-text">{line2}</span>}
      </h2>
    </div>
  )
}
