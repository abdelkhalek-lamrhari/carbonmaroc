"use client"

import { useLanguage } from "@/lib/i18n/language-context"
import { LANGS, LANG_LABELS } from "@/lib/i18n/translations"

// FR / EN / ع pill switcher.
export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLanguage()

  return (
    <div className={`inline-flex items-center gap-0.5 rounded-full border border-white/15 bg-night/60 p-1 backdrop-blur-md ${className}`}>
      {LANGS.map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`font-display rounded-full px-3 py-1 text-sm tracking-[0.15em] transition-all ${
            lang === l ? "bg-[image:var(--gta-warm)] text-white shadow-[0_4px_14px_-4px_rgba(255,42,138,0.8)]" : "text-white/70 hover:text-white"
          }`}
        >
          {LANG_LABELS[l]}
        </button>
      ))}
    </div>
  )
}
