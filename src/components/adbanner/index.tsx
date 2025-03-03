"use client"

import Script from "next/script"
import { useEffect } from "react"

export default function AdBanner() {
  useEffect(() => {
    try {
      // Certifique-se de que o objeto adsbygoogle existe
      if (typeof window !== "undefined") {
        // @ts-ignore
        ;(window.adsbygoogle = window.adsbygoogle || []).push({})
      }
    } catch (err) {
      console.error("Erro ao carregar anúncios:", err)
    }
  }, [])

  return (
    <div className="w-full flex justify-center my-4">
      <ins
        className="adsbygoogle"
        style={{ display: "block", width: "100%", height: "90px" }}
        data-ad-client="ca-pub-3689459107369386"
        data-ad-slot="6909562272"
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    
    </div>
    
  )
}

