// Carbon Maroc logo in the GTA VI style → public/brand/cm-logo.png, cm-mark.png, cm-logo.svg
// Requires "Titan One" installed in fontconfig (used for both the big letters and the wordmark).
import sharp from "sharp"
import { mkdirSync, writeFileSync } from "node:fs"

const F = "Titan One"
const PURPLE = "#4a0f6e"
const MAGENTA = "#c21a8c"

// palm frond silhouette (reused)
const PALM = `
<g id="palm">
  <path d="M0 0 C-60 -25 -120 -15 -165 35 C-110 10 -60 10 -2 24 Z"/>
  <path d="M0 0 C-35 -50 -80 -62 -125 -50 C-80 -46 -45 -26 -4 10 Z"/>
  <path d="M0 0 C-12 -60 2 -110 50 -135 C24 -100 20 -50 10 6 Z"/>
  <path d="M0 0 C35 -50 95 -62 150 -36 C95 -36 45 -18 12 12 Z"/>
  <path d="M0 0 C55 -10 115 15 150 60 C100 32 55 24 10 24 Z"/>
  <path d="M0 0 C45 25 80 70 88 130 C66 84 40 48 2 30 Z"/>
  <path d="M0 0 C-50 25 -80 70 -90 130 C-66 84 -38 48 -2 30 Z"/>
  <path d="M-6 0 C-18 90 -16 190 4 300 L26 300 C14 190 12 90 10 0 Z"/>
</g>`

function big(inner) {
  // One "CM" text node reused for strokes/fills.
  return `<text x="600" y="640" text-anchor="middle" font-family="${F}" font-size="640" letter-spacing="-30" ${inner}>CM</text>`
}

const SVG = (w, h, scale = 1, markOnly = false) => `
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1200 900" width="${w}" height="${h}">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#5b2bd6"/>
      <stop offset="0.28" stop-color="#9a3fd1"/>
      <stop offset="0.52" stop-color="#ff5fb0"/>
      <stop offset="0.74" stop-color="#ff8a5c"/>
      <stop offset="1" stop-color="#ffc247"/>
    </linearGradient>
    <linearGradient id="sun" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffe68a"/>
      <stop offset="1" stop-color="#ff7a4a"/>
    </linearGradient>
    <clipPath id="letters">${big("")}</clipPath>
    <filter id="shadow" x="-10%" y="-10%" width="120%" height="130%">
      <feDropShadow dx="0" dy="18" stdDeviation="14" flood-color="#000" flood-opacity="0.45"/>
    </filter>
    <filter id="wmshadow" x="-10%" y="-10%" width="120%" height="140%">
      <feDropShadow dx="0" dy="10" stdDeviation="6" flood-color="#2a0640" flood-opacity="0.6"/>
    </filter>
    ${PALM}
  </defs>

  <g transform="translate(600 450) skewX(-10) translate(-600 -450)" filter="url(#shadow)">
    <!-- outer magenta/purple stroke -->
    ${big(`fill="${PURPLE}" stroke="${PURPLE}" stroke-width="56" stroke-linejoin="round"`)}
    ${big(`fill="${MAGENTA}" stroke="${MAGENTA}" stroke-width="40" stroke-linejoin="round"`)}
    <!-- white inner stroke -->
    ${big(`fill="#ffffff" stroke="#ffffff" stroke-width="22" stroke-linejoin="round"`)}
    <!-- gradient sky inside the letters -->
    <g clip-path="url(#letters)">
      <rect x="0" y="0" width="1200" height="900" fill="url(#sky)"/>
      <circle cx="760" cy="560" r="150" fill="url(#sun)" opacity="0.95"/>
      <g fill="#2a0845" opacity="0.55">
        <use xlink:href="#palm" transform="translate(300 560) scale(1.1)"/>
        <use xlink:href="#palm" transform="translate(930 520) scale(-1.0 1.0)"/>
        <use xlink:href="#palm" transform="translate(620 600) scale(0.75)"/>
      </g>
      <!-- horizon glow -->
      <rect x="0" y="560" width="1200" height="340" fill="url(#sun)" opacity="0.18"/>
    </g>
  </g>

  ${markOnly ? "" : `
  <!-- wordmark -->
  <g font-family="${F}" text-anchor="middle" fill="#ffffff" stroke="${PURPLE}" stroke-linejoin="round" paint-order="stroke" filter="url(#wmshadow)">
    <text x="600" y="470" font-size="200" letter-spacing="-4" stroke-width="22">carbon</text>
    <text x="600" y="650" font-size="200" letter-spacing="-4" stroke-width="22">maroc</text>
  </g>`}
</svg>`

mkdirSync("public/brand", { recursive: true })
writeFileSync("public/brand/cm-logo.svg", SVG(1200, 900))
await sharp(Buffer.from(SVG(2400, 1800))).png().toFile("public/brand/cm-logo.png")
await sharp(Buffer.from(SVG(1200, 900, 1, true))).trim().resize({ height: 160 }).png().toFile("public/brand/cm-mark.png")
await sharp(Buffer.from(SVG(1200, 900, 1, true))).trim().resize(512, 512, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile("app/icon.png")
console.log("wrote public/brand/cm-logo.{svg,png}, cm-mark.png, app/icon.png")
