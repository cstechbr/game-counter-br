import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Game Counter BR",
    short_name: "Game Counter BR",
    description: "Contador para jogos de RPG, jogos de tabuleiro, cartas e outros jogos.",
    start_url: "/",
    display: "standalone",
    background_color: "#030712",
    theme_color: "#6d28d9",
    icons: [
        { "src": "/favicon.ico", "type": "image/x-icon", "sizes": "16x16 32x32" },
        { "src": "/icon-192.png", "type": "image/png", "sizes": "192x192" },
        { "src": "/icon-512.png", "type": "image/png", "sizes": "512x512" },
        { "src": "/icon-192-maskable.png", "type": "image/png", "sizes": "192x192", "purpose": "maskable" },
        { "src": "/icon-512-maskable.png", "type": "image/png", "sizes": "512x512", "purpose": "maskable" }
      ],
  }
}

