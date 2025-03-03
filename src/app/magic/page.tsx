"use client"

import MagicCounter from "@/components/magic-counter"
import { useState } from "react"

export default function MagicPage() {
  const [gameMode, setGameMode] = useState<"standard" | "commander">("standard")
  const [startingLife, setStartingLife] = useState(20)

  return (
    <MagicCounter
      gameMode={gameMode}
      startingLife={startingLife}
      onGameModeChange={setGameMode}
      onStartingLifeChange={setStartingLife}
    />
  )
}

