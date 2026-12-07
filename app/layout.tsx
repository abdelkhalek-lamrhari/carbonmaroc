import type React from "react"
import type { Metadata, Viewport } from "next"
import { Bebas_Neue, Urbanist, Rye, Archivo, Pirata_One, Anton, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { FloatingChat } from "@/components/chat/floating-chat"
import { Toaster } from "@/components/ui/sonner"
import { LanguageProvider } from "@/lib/i18n/language-context"
import { AuthProvider } from "@/lib/supabase/auth-context"
import "./globals.css"

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
})

const urbanist = Urbanist({
  subsets: ["latin"],
  variable: "--font-urbanist",
})

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  style: ["normal", "italic"],
  variable: "--font-archivo",
})

const pirata = Pirata_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pirata",
})

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" })
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })

const oldStar = Rye({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-oldstar",
})

export const metadata: Metadata = {
  title: "Carbon Maroc — Covering & Personnalisation Auto, Casablanca",
  description:
    "Studio premium de covering automobile à Casablanca. Full wrap, PPF, chrome delete, céramique. Précision × Passion × Puissance.",
  openGraph: {
    title: "Carbon Maroc — Covering & Personnalisation Auto, Casablanca",
    description: "Studio premium de covering automobile à Casablanca. Full wrap, PPF, chrome delete, céramique.",
    locale: "fr_MA",
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: "#0b0820",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className="dark">
      <body className={`${urbanist.variable} ${bebasNeue.variable} ${oldStar.variable} ${archivo.variable} ${pirata.variable} ${anton.variable} ${inter.variable} font-sans antialiased`}>
        <AuthProvider>
          <LanguageProvider>
            {children}
            <Toaster position="top-center" richColors />
          </LanguageProvider>
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  )
}
