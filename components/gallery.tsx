"use client"

import { useEffect, useState, useCallback } from "react"
import Link from "next/link"
import { X, ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react"
import { useLanguage } from "@/lib/i18n/language-context"
import { supabase } from "@/lib/supabase/client"
import { finishLabel, type Project } from "@/lib/supabase/types"
import { MissionTitle } from "@/components/gta/mission-title"

type GalleryItem = { src: string; title: string; category: string }

// Fallback used only if the database returns nothing / errors.
const galleryImages: GalleryItem[] = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT%20Image%20Oct%2011%2C%202025%2C%2008_29_53%20PM-hUejUq3d0nXaaKAyF0L9FSekPmL4Ig.png",
    title: "Audi Quattro Custom Wrap",
    category: "Full Wrap",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-removebg-preview-2WwTlSGo86ZncwUDeV4lVmSzH9udDe.png",
    title: "Mercedes C63 AMG",
    category: "Chrome Delete",
  },
  {
    src: "https://i.ibb.co/fzqbx8FM/Fd9axep.png",
    title: "Custom Motorcycle",
    category: "Custom Graphics",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/maxresdefault-removebg-preview-lsfyRkeoUie5oMXU2Jo2ZSjcDLT2Gc.png",
    title: "Audi SUV Wrap",
    category: "Full Wrap",
  },
  {
    src: "https://i.ibb.co/jkF0zZMY/KXSY01-F-1.gif",
    title: "LED Ambient Lighting",
    category: "Interior Customization",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/golf8-gtd-XUnAKwV4NRrrdrUgg147gbVjWcal1x.jpeg",
    title: "VW Golf 8 GTD - Full Wrap & Wheel Paint",
    category: "Full Wrap",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/seat-leon-fr-SdVctfkoagPKwZdbSBmPsanDJlV3Rz.jpeg",
    title: "Seat Leon FR - Full Wrap",
    category: "Full Wrap",
  },
]

// Loading-screen collage: first tile is a wide feature, the rest tile in.
const spans = ["md:col-span-2 md:row-span-2", "", "", "md:col-span-2", "", "", ""]
const tilts = ["-rotate-1", "rotate-1", "-rotate-[0.6deg]", "rotate-[0.8deg]", "-rotate-1", "rotate-1", "-rotate-[0.6deg]"]

export function Gallery() {
  const { d } = useLanguage()
  const [activeFilter, setActiveFilter] = useState("All")
  const [lightbox, setLightbox] = useState<number | null>(null)
  const [projects, setProjects] = useState<Project[] | null>(null)

  // Fetch published projects from Supabase; fall back to the static list if empty/error.
  useEffect(() => {
    supabase
      .from("projects")
      .select("id, title, image_url, finish, car_type")
      .eq("is_published", true)
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        setProjects(!error && data ? (data as Project[]) : [])
      })
  }, [])

  const usingDb = !!projects && projects.length > 0
  const items: GalleryItem[] = usingDb
    ? projects!.map((p) => ({ src: p.image_url || "/placeholder.svg", title: p.title, category: p.finish }))
    : galleryImages

  const labelFor = (cat: string) => (usingDb ? finishLabel(cat) : (d.gallery.categories[cat] ?? cat))
  const filterLabel = (key: string) => (key === "All" ? d.gallery.filterAll : labelFor(key))

  const filters = usingDb
    ? ["All", ...Array.from(new Set(projects!.map((p) => p.finish)))]
    : ["All", "Full Wrap", "Chrome Delete", "Custom Graphics", "Interior Customization"]

  const filtered = activeFilter === "All" ? items : items.filter((img) => img.category === activeFilter)

  const close = useCallback(() => setLightbox(null), [])
  const next = useCallback(() => setLightbox((p) => (p !== null ? (p + 1) % filtered.length : null)), [filtered.length])
  const prev = useCallback(
    () => setLightbox((p) => (p !== null ? (p - 1 + filtered.length) % filtered.length : null)),
    [filtered.length],
  )

  // Keyboard nav for the lightbox.
  useEffect(() => {
    if (lightbox === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close()
      if (e.key === "ArrowRight") next()
      if (e.key === "ArrowLeft") prev()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [lightbox, close, next, prev])

  return (
    <section id="gallery" className="relative py-24 md:py-36 overflow-hidden bg-night/40">
      <div className="absolute inset-x-0 top-0 gta-line opacity-60" />
      <div className="absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-secondary/10 blur-[160px]" />

      <div className="container relative z-10 mx-auto px-4 lg:px-8">
        <div className="mb-10 md:mb-14 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <MissionTitle eyebrow={d.gallery.badge} line1={d.gallery.title} />
            <p className="mt-4 max-w-xl text-lg md:text-xl text-muted-foreground">{d.gallery.subtitle}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {filters.map((f) => {
              const active = activeFilter === f
              return (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`font-display rounded-full px-5 py-2.5 text-sm md:text-base tracking-[0.18em] transition-all ${
                    active
                      ? "bg-[image:var(--gta-warm)] text-white shadow-[0_8px_24px_-8px_rgba(255,42,138,0.9)]"
                      : "border border-white/15 bg-night/50 text-white/75 hover:border-accent hover:text-white"
                  }`}
                >
                  {filterLabel(f)}
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[220px] md:auto-rows-[240px] gap-5">
          {filtered.map((img, i) => (
            <button
              key={`${img.src}-${i}`}
              onClick={() => setLightbox(i)}
              className={`panel group text-start ${spans[i % spans.length]} ${tilts[i % tilts.length]} hover:rotate-0 hover:z-10 transition-transform duration-500`}
            >
              <img
                src={img.src || "/placeholder.svg"}
                alt={img.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
              <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                <span className="sticker font-display px-3 py-1 text-[11px] tracking-[0.25em]">{labelFor(img.category)}</span>
                <h3 className="font-display mt-3 text-2xl md:text-3xl leading-none text-white drop-shadow-[0_2px_0_rgba(0,0,0,0.8)]">
                  {img.title}
                </h3>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link href="/realisations" className="btn-gta font-display inline-flex items-center gap-2 px-8 py-4 text-lg tracking-[0.2em]">
            {d.ui.viewAll} <ArrowUpRight className="h-5 w-5" />
          </Link>
        </div>
      </div>

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-night/95 backdrop-blur-md animate-in fade-in duration-200"
          onClick={close}
          role="dialog"
          aria-modal="true"
        >
          <div className="absolute inset-0 pointer-events-none gradient-bg opacity-40" />

          <button
            onClick={close}
            className="absolute top-4 right-4 md:top-8 md:right-8 z-10 grid h-12 w-12 place-items-center rounded-full border border-white/20 bg-night/70 text-white hover:border-primary hover:text-primary transition-colors"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation()
              prev()
            }}
            className="absolute left-3 md:left-8 z-10 grid h-12 w-12 place-items-center rounded-full border border-white/20 bg-night/70 text-white hover:border-accent hover:text-accent transition-colors"
            aria-label="Previous"
          >
            <ChevronLeft className="h-7 w-7" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation()
              next()
            }}
            className="absolute right-3 md:right-8 z-10 grid h-12 w-12 place-items-center rounded-full border border-white/20 bg-night/70 text-white hover:border-accent hover:text-accent transition-colors"
            aria-label="Next"
          >
            <ChevronRight className="h-7 w-7" />
          </button>

          <figure className="panel relative mx-4 md:mx-16 max-w-6xl max-h-[88vh]" onClick={(e) => e.stopPropagation()}>
            <img src={filtered[lightbox].src || "/placeholder.svg"} alt={filtered[lightbox].title} className="max-h-[88vh] w-auto object-contain" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night via-night/80 to-transparent p-6 md:p-8">
              <span className="sticker font-display px-3 py-1 text-xs tracking-[0.25em]">{labelFor(filtered[lightbox].category)}</span>
              <h3 className="font-display mt-3 text-3xl md:text-5xl leading-none text-white">{filtered[lightbox].title}</h3>
              <span className="font-display mt-2 block text-sm tracking-[0.3em] text-white/50">
                {lightbox + 1} / {filtered.length}
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  )
}
