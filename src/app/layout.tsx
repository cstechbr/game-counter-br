import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import Footer from "@/components/footer"
import Script from "next/script"
import AdBanner from "@/components/adbanner"
import { AdBannerAMP } from "@/components/adBannerAMP"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Magic Counter - Contador de Vida para MTG",
  description: "Contador de vida para Magic: The Gathering e outros jogos de tabuleiro",
  icons: {
    icon: "/favicon2.ico",
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        {/* Google AdSense */}
        <Script
          id="google-adsense"
          strategy="afterInteractive"
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3689459107369386"
          crossOrigin="anonymous"
        />
        <meta name="google-adsense-account" content="ca-pub-3689459107369386"/>
        <Script>
            (adsbygoogle = window.adsbygoogle || []).push({});
        </Script>
      </head>
      <body className={`${inter.className}`} suppressHydrationWarning>
        <ThemeProvider defaultTheme="dark" storageKey="magic-counter-theme">
          {children}
        </ThemeProvider>
        <AdBanner/>
        <AdBannerAMP />
        <Footer />
      </body>
    </html>
  )
}

