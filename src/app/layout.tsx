import type React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Footer from "@/components/footer";
import Script from "next/script";
import AdBanner from "@/components/adbanner";
import { AdBannerAMP } from "@/components/adBannerAMP";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Game Counter BR",
  description:
    "Contador para jogos de RPG, jogos de tabuleiro, cartas e outros jogos.",
  icons: {
    icon: "/favicon2.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <Script
          src="https://cdn.jsdelivr.net/npm/three@0.132.2/build/three.min.js"
          strategy="beforeInteractive"
        />
        <Script
          src="https://cdn.jsdelivr.net/npm/cannon@0.6.2/build/cannon.min.js"
          strategy="beforeInteractive"
        />
        <Script
          src="https://cdn.jsdelivr.net/npm/threejs-dice@1.1.0/lib/dice.js"
          strategy="beforeInteractive"
        />
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-0QD3GEC1BQ"
        ></Script>
        <Script id="google-analytics" strategy="afterInteractive">
          {`
				window.dataLayer = window.dataLayer || [];
				function gtag(){dataLayer.push(arguments);}
				gtag('js', new Date());

				gtag('config', 'G-0QD3GEC1BQ');
			`}
        </Script>
        {/* Google AdSense */}
        <Script
          id="google-adsense"
          strategy="afterInteractive"
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3689459107369386"
          crossOrigin="anonymous"
        />
        <meta name="google-adsense-account" content="ca-pub-3689459107369386" />
        <Script>(adsbygoogle = window.adsbygoogle || []).push({});</Script>
      </head>
      <body className={`${inter.className}`} suppressHydrationWarning>
        <ThemeProvider defaultTheme="dark" storageKey="magic-counter-theme">
          {children}
        </ThemeProvider>
        <AdBanner />
        <AdBannerAMP />
        <Footer />
      </body>
    </html>
  );
}
