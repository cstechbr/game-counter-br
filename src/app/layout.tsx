import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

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
      <body className={inter.className} suppressHydrationWarning>
        <ThemeProvider defaultTheme="dark" storageKey="magic-counter-theme">
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}

