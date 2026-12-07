// Renders the brand mark to PNG: app/icon.png (favicon), app/opengraph-image.png, public/logo.png.
// Uses sharp (librsvg). Needs "Bebas Neue" installed in fontconfig for the monogram text.
import sharp from "sharp"
import { writeFileSync, mkdirSync } from "node:fs"

const G = `
  <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#ffd23f"/><stop offset="0.3" stop-color="#ff8140"/>
    <stop offset="0.6" stop-color="#ff2a8a"/><stop offset="0.85" stop-color="#9b4dff"/><stop offset="1" stop-color="#3fe0ff"/>
  </linearGradient>
  <linearGradient id="gs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd23f"/><stop offset="1" stop-color="#ff2a8a"/></linearGradient>
  <linearGradient id="gh" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#ffd23f"/><stop offset="0.26" stop-color="#ff8140"/>
    <stop offset="0.56" stop-color="#ff2a8a"/><stop offset="0.84" stop-color="#9b4dff"/><stop offset="1" stop-color="#3fe0ff"/>
  </linearGradient>`

const PALM = (fill) => `
  <g transform="translate(26 44) scale(0.9)" fill="${fill}">
    <path d="M6 48 C2 32 2 20 8 8 L12 9 C8 20 8 32 12 48 Z"/>
    <path d="M10 10 C0 6 -8 10 -12 18 C-2 12 4 12 10 14 Z"/>
    <path d="M10 10 C4 0 -2 -4 -10 -2 C-2 0 4 4 10 12 Z"/>
    <path d="M10 10 C12 0 18 -6 28 -6 C20 -2 16 4 12 12 Z"/>
    <path d="M10 10 C20 4 30 6 36 14 C28 10 20 12 12 14 Z"/>
    <path d="M10 10 C18 14 26 20 28 30 C22 22 16 18 10 16 Z"/>
    <path d="M10 10 C2 14 -4 22 -4 32 C0 24 4 18 10 16 Z"/>
  </g>`

const mark = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="1024" height="1024">
  <defs>${G}</defs>
  <rect x="4" y="4" width="112" height="112" rx="24" fill="#0b0820"/>
  <rect x="4" y="4" width="112" height="112" rx="24" fill="none" stroke="url(#g)" stroke-width="4"/>
  <circle cx="84" cy="40" r="20" fill="url(#gs)"/>
  <rect x="60" y="46" width="50" height="3" fill="#0b0820"/>
  <rect x="60" y="53" width="50" height="4" fill="#0b0820"/>
  <text x="58" y="98" text-anchor="middle" font-family="Bebas Neue" font-size="76" letter-spacing="-2"
        fill="url(#g)" stroke="#0b0820" stroke-width="2.5" paint-order="stroke">CM</text>
  ${PALM("#0b0820")}
  <g transform="translate(1 -1) scale(0.92)">${PALM("url(#g)")}</g>
</svg>`

const og = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <defs>${G}
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0a0720"/><stop offset="0.42" stop-color="#1a0f3a"/>
      <stop offset="0.72" stop-color="#5a1a5a"/><stop offset="1" stop-color="#d9287a"/>
    </linearGradient>
    <radialGradient id="halo"><stop offset="0.5" stop-color="#ff8140" stop-opacity="0.55"/><stop offset="1" stop-color="#ff2a8a" stop-opacity="0"/></radialGradient>
    <mask id="slits"><rect width="1200" height="630" fill="#fff"/>
      <rect x="0" y="372" width="1200" height="5" fill="#000"/><rect x="0" y="390" width="1200" height="8" fill="#000"/>
      <rect x="0" y="412" width="1200" height="11" fill="#000"/><rect x="0" y="440" width="1200" height="14" fill="#000"/></mask>
  </defs>
  <rect width="1200" height="630" fill="url(#sky)"/>
  <circle cx="820" cy="330" r="300" fill="url(#halo)"/>
  <circle cx="820" cy="330" r="150" fill="url(#gs)" mask="url(#slits)"/>
  <!-- skyline -->
  <g fill="#0b0820">
    <rect x="0" y="470" width="140" height="160"/><rect x="150" y="440" width="90" height="190"/><rect x="250" y="490" width="120" height="140"/>
    <rect x="390" y="380" width="70" height="250"/><rect x="470" y="380" width="70" height="250"/>
    <rect x="560" y="460" width="100" height="170"/><rect x="670" y="430" width="60" height="200"/>
    <rect x="760" y="475" width="320" height="155"/><rect x="860" y="320" width="54" height="160"/><rect x="856" y="300" width="62" height="24"/><rect x="868" y="278" width="38" height="24"/>
    <rect x="1100" y="450" width="80" height="180"/><rect x="1190" y="410" width="60" height="220"/><rect x="1260" y="480" width="130" height="150"/>
  </g>
  <rect x="0" y="560" width="1200" height="70" fill="#07051a"/>
  <rect x="0" y="558" width="1200" height="4" fill="url(#gh)"/>
  <!-- text -->
  <g transform="skewX(-7)">
    <text x="110" y="300" font-family="Bebas Neue" font-size="190" fill="#ffffff" stroke="#0b0820" stroke-width="8" paint-order="stroke">CARBON</text>
    <text x="110" y="470" font-family="Bebas Neue" font-size="190" fill="url(#gh)" stroke="#0b0820" stroke-width="8" paint-order="stroke">MAROC</text>
  </g>
  <text x="84" y="540" font-family="Bebas Neue" font-size="34" letter-spacing="8" fill="#ffffff" opacity="0.9">CASABLANCA  ·  COVERING  ·  PPF  ·  CHROME DELETE  ·  CÉRAMIQUE</text>
</svg>`

mkdirSync("public", { recursive: true })
await sharp(Buffer.from(mark)).png().toFile("public/logo.png")
await sharp(Buffer.from(mark)).resize(512, 512).png().toFile("app/icon.png")
await sharp(Buffer.from(og)).png().toFile("app/opengraph-image.png")
writeFileSync("public/logo.svg", mark.trim())
console.log("brand assets written: public/logo.png, public/logo.svg, app/icon.png, app/opengraph-image.png")
