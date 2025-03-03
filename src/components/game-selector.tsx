"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import MagicCounter from "@/components/magic-counter"
import { Sparkles, Moon, Sun } from "lucide-react"
import { useTheme } from "@/components/theme-provider"

export default function GameSelector() {
  const [selectedGame, setSelectedGame] = useState<string | null>(null)
  const [gameMode, setGameMode] = useState<"standard" | "commander">("standard")
  const [startingLife, setStartingLife] = useState<number>(20)
  const { theme, setTheme } = useTheme()

  if (selectedGame === "magic") {
    return <MagicCounter onBack={() => setSelectedGame(null)} gameMode={gameMode} startingLife={startingLife} />
  }

  return (
    <div className="container min-h-screen max-w-md mx-auto py-10">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="flex justify-end mb-4">
          <Button variant="ghost" size="icon" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
        </div>

        <Card className="border-2 border-primary/20 bg-card/50 backdrop-blur-sm">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold flex items-center justify-center gap-2">
              <Sparkles className="h-6 w-6 text-primary" />
              Magic Counter
            </CardTitle>
            <CardDescription>Contador de vida para Magic: The Gathering</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-medium mb-2">Modo de Jogo</h3>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant={gameMode === "standard" ? "default" : "outline"}
                    onClick={() => {
                      setGameMode("standard")
                      setStartingLife(20)
                    }}
                    className="h-12"
                  >
                    Standard (20 vida)
                  </Button>
                  <Button
                    variant={gameMode === "commander" ? "default" : "outline"}
                    onClick={() => {
                      setGameMode("commander")
                      setStartingLife(40)
                    }}
                    className="h-12"
                  >
                    Commander (40 vida)
                  </Button>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium mb-2">Vida Inicial</h3>
                <div className="grid grid-cols-3 gap-2">
                  {[20, 30, 40, 50, 60].map((life) => (
                    <Button
                      key={life}
                      variant={startingLife === life ? "default" : "outline"}
                      onClick={() => setStartingLife(life)}
                      className="h-10"
                    >
                      {life}
                    </Button>
                  ))}
                </div>
              </div>

              <Button
                className="w-full h-14 text-lg relative overflow-hidden group magic-gradient"
                onClick={() => setSelectedGame("magic")}
              >
                Iniciar Jogo
              </Button>
            </div>
          </CardContent>
          <CardFooter className="flex justify-center">
            <p className="text-xs text-muted-foreground">Versão 2.0 - Contador Completo para MTG</p>
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  )
}

