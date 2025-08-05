"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Plus,
  Minus,
  Heart,
  Settings,
  Palette,
  Droplets,
  Crown,
  Zap,
  Star,
  Shield,
  Target,
  Skull,
  Moon,
  Sun,
  RotateCcw,
  User,
} from "lucide-react"
import DiceRoller from "@/components/dice-roller"
import { cn } from "@/lib/utils"
import GameHeader from "@/components/layout/game-header";
import { useTheme } from "./theme-provider"

// // Hook simples para tema com persistência
// const useTheme = () => {
//   const [theme, setTheme] = useState<"light" | "dark">("light")

//   useEffect(() => {
//     const savedTheme = localStorage.getItem("magic-counter-theme") as "light" | "dark"
//     if (savedTheme) {
//       setTheme(savedTheme)
//     }
//   }, [])

//   const updateTheme = (newTheme: "light" | "dark") => {
//     setTheme(newTheme)
//     localStorage.setItem("magic-counter-theme", newTheme)
//   }

//   return { theme, setTheme: updateTheme }
// }



// Tipos de contadores do Magic
const counterTypes = [
  {
    id: "commander",
    name: "Comandante",
    icon: <Crown className="h-3 w-3 text-yellow-500" />,
  },
  {
    id: "energy",
    name: "Energia",
    icon: <Zap className="h-3 w-3 text-blue-500" />,
  },
  {
    id: "poison",
    name: "Veneno",
    icon: <Droplets className="h-3 w-3 text-green-500" />,
  },
  {
    id: "toxic",
    name: "Tóxico",
    icon: <Skull className="h-3 w-3 text-slate-500" />,
  },
  {
    id: "shield",
    name: "Escudo",
    icon: <Shield className="h-3 w-3 text-gray-500" />,
  },
  {
    id: "proliferate",
    name: "Proliferar",
    icon: <Star className="h-3 w-3 text-purple-500" />,
  },
  {
    id: "stunning",
    name: "Atordoar",
    icon: <Target className="h-3 w-3 text-pink-500" />,
  },
]

// Todas as combinações de cores do Magic
const magicColors = [
  // Monocores
  { id: "white", name: "Branco", color: "#f9fafb", textColor: "#1f2937" },
  { id: "blue", name: "Azul", color: "#1d4ed8", textColor: "#ffffff" },
  { id: "black", name: "Preto", color: "#1f2937", textColor: "#ffffff" },
  { id: "red", name: "Vermelho", color: "#dc2626", textColor: "#ffffff" },
  { id: "green", name: "Verde", color: "#15803d", textColor: "#ffffff" },

  // Guildas (Bicores)
  { id: "azorius", name: "Azorius (W/U)", color: "linear-gradient(135deg, #f9fafb, #1d4ed8)", textColor: "#ffffff" },
  { id: "dimir", name: "Dimir (U/B)", color: "linear-gradient(135deg, #1d4ed8, #1f2937)", textColor: "#ffffff" },
  { id: "rakdos", name: "Rakdos (B/R)", color: "linear-gradient(135deg, #1f2937, #dc2626)", textColor: "#ffffff" },
  { id: "gruul", name: "Gruul (R/G)", color: "linear-gradient(135deg, #dc2626, #15803d)", textColor: "#ffffff" },
  { id: "selesnya", name: "Selesnya (G/W)", color: "linear-gradient(135deg, #15803d, #f9fafb)", textColor: "#1f2937" },
  { id: "orzhov", name: "Orzhov (W/B)", color: "linear-gradient(135deg, #f9fafb, #1f2937)", textColor: "#ffffff" },
  { id: "izzet", name: "Izzet (U/R)", color: "linear-gradient(135deg, #1d4ed8, #dc2626)", textColor: "#ffffff" },
  { id: "golgari", name: "Golgari (B/G)", color: "linear-gradient(135deg, #1f2937, #15803d)", textColor: "#ffffff" },
  { id: "boros", name: "Boros (R/W)", color: "linear-gradient(135deg, #dc2626, #f9fafb)", textColor: "#1f2937" },
  { id: "simic", name: "Simic (G/U)", color: "linear-gradient(135deg, #15803d, #1d4ed8)", textColor: "#ffffff" },

  // Shards (Tricolores)
  {
    id: "bant",
    name: "Bant (W/U/G)",
    color: "linear-gradient(135deg, #f9fafb, #1d4ed8, #15803d)",
    textColor: "#ffffff",
  },
  {
    id: "esper",
    name: "Esper (W/U/B)",
    color: "linear-gradient(135deg, #f9fafb, #1d4ed8, #1f2937)",
    textColor: "#ffffff",
  },
  {
    id: "grixis",
    name: "Grixis (U/B/R)",
    color: "linear-gradient(135deg, #1d4ed8, #1f2937, #dc2626)",
    textColor: "#ffffff",
  },
  {
    id: "jund",
    name: "Jund (B/R/G)",
    color: "linear-gradient(135deg, #1f2937, #dc2626, #15803d)",
    textColor: "#ffffff",
  },
  {
    id: "naya",
    name: "Naya (R/G/W)",
    color: "linear-gradient(135deg, #dc2626, #15803d, #f9fafb)",
    textColor: "#ffffff",
  },

  // Wedges (Tricolores)
  {
    id: "abzan",
    name: "Abzan (W/B/G)",
    color: "linear-gradient(135deg, #f9fafb, #1f2937, #15803d)",
    textColor: "#ffffff",
  },
  {
    id: "jeskai",
    name: "Jeskai (U/R/W)",
    color: "linear-gradient(135deg, #1d4ed8, #dc2626, #f9fafb)",
    textColor: "#ffffff",
  },
  {
    id: "sultai",
    name: "Sultai (B/G/U)",
    color: "linear-gradient(135deg, #1f2937, #15803d, #1d4ed8)",
    textColor: "#ffffff",
  },
  {
    id: "mardu",
    name: "Mardu (R/W/B)",
    color: "linear-gradient(135deg, #dc2626, #f9fafb, #1f2937)",
    textColor: "#ffffff",
  },
  {
    id: "temur",
    name: "Temur (G/U/R)",
    color: "linear-gradient(135deg, #15803d, #1d4ed8, #dc2626)",
    textColor: "#ffffff",
  },

  // Quadricolores
  {
    id: "chaos",
    name: "Chaos (U/B/R/G)",
    color: "linear-gradient(135deg, #1d4ed8, #1f2937, #dc2626, #15803d)",
    textColor: "#ffffff",
  },
  {
    id: "aggression",
    name: "Aggression (B/R/G/W)",
    color: "linear-gradient(135deg, #1f2937, #dc2626, #15803d, #f9fafb)",
    textColor: "#ffffff",
  },
  {
    id: "altruism",
    name: "Altruism (R/G/W/U)",
    color: "linear-gradient(135deg, #dc2626, #15803d, #f9fafb, #1d4ed8)",
    textColor: "#ffffff",
  },
  {
    id: "growth",
    name: "Growth (G/W/U/B)",
    color: "linear-gradient(135deg, #15803d, #f9fafb, #1d4ed8, #1f2937)",
    textColor: "#ffffff",
  },
  {
    id: "artifice",
    name: "Artifice (W/U/B/R)",
    color: "linear-gradient(135deg, #f9fafb, #1d4ed8, #1f2937, #dc2626)",
    textColor: "#ffffff",
  },

  // Pentacolor
  {
    id: "wubrg",
    name: "WUBRG (Todas)",
    color: "linear-gradient(135deg, #f9fafb, #1d4ed8, #1f2937, #dc2626, #15803d)",
    textColor: "#ffffff",
  },

  // Incolores
  { id: "colorless", name: "Incolor", color: "#6b7280", textColor: "#ffffff" },
]

interface Player {
  id: number
  name: string
  life: number
  counters: { id: string; value: number }[]
  color: (typeof magicColors)[0]
  commander1?: string
  commander2?: string
}

interface MagicCounterProps {
  gameMode: "standard" | "commander"
  startingLife: number
  onGameModeChange: (mode: "standard" | "commander") => void
  onStartingLifeChange: (life: number) => void
}

export default function MagicCounter({
  gameMode,
  startingLife,
  onGameModeChange,
  onStartingLifeChange,
}: MagicCounterProps) {
  const [players, setPlayers] = useState<Player[]>([])
  const [activeTab, setActiveTab] = useState("counter")
  const [colorDialogPlayerId, setColorDialogPlayerId] = useState<number | null>(null)
  const [commanderDialogPlayerId, setCommanderDialogPlayerId] = useState<number | null>(null)
  const [activeCounters, setActiveCounters] = useState<string[]>(["commander", "poison"])
  const [showCounterSettings, setShowCounterSettings] = useState(false)
  const { theme, setTheme } = useTheme();

  // Carregar dados salvos
  useEffect(() => {
    const savedData = localStorage.getItem("magic-counter-data")
    if (savedData) {
      try {
        const data = JSON.parse(savedData)
        if (data.players && Array.isArray(data.players)) {
          setPlayers(data.players)
        }
        if (data.activeCounters && Array.isArray(data.activeCounters)) {
          setActiveCounters(data.activeCounters)
        }
      } catch (error) {
        console.error("Erro ao carregar dados salvos:", error)
      }
    }
  }, [])

  // Salvar dados automaticamente
  useEffect(() => {
    if (players.length > 0) {
      const dataToSave = {
        players,
        activeCounters,
        gameMode,
        startingLife,
      }
      localStorage.setItem("magic-counter-data", JSON.stringify(dataToSave))
    }
  }, [players, activeCounters, gameMode, startingLife])

  // Inicializar jogadores
  useEffect(() => {
    const savedData = localStorage.getItem("magic-counter-data")
    if (!savedData) {
      setPlayers([
        {
          id: 1,
          name: "Jogador 1",
          life: startingLife,
          color: magicColors[0],
          counters: [],
        },
        {
          id: 2,
          name: "Jogador 2",
          life: startingLife,
          color: magicColors[3],
          counters: [],
        },
      ])
    }
  }, [startingLife])

  const updatePlayerLife = (playerId: number, change: number) => {
    setPlayers(
      players.map((player) => {
        if (player.id === playerId) {
          return {
            ...player,
            life: Math.max(0, player.life + change),
          }
        }
        return player
      }),
    )
  }

  const updatePlayerName = (playerId: number, name: string) => {
    setPlayers(
      players.map((player) => {
        if (player.id === playerId) {
          return {
            ...player,
            name,
          }
        }
        return player
      }),
    )
  }

  const updatePlayerCommander = (playerId: number, commanderNumber: 1 | 2, name: string) => {
    setPlayers(
      players.map((player) => {
        if (player.id === playerId) {
          return {
            ...player,
            [commanderNumber === 1 ? "commander1" : "commander2"]: name,
          }
        }
        return player
      }),
    )
  }

  const updatePlayerColor = (playerId: number, colorId: string) => {
    setPlayers(
      players.map((player) => {
        if (player.id === playerId) {
          const newColor = magicColors.find((c) => c.id === colorId) || player.color
          return {
            ...player,
            color: newColor,
          }
        }
        return player
      }),
    )
    setColorDialogPlayerId(null)
  }

  const updatePlayerCounter = (playerId: number, counterId: string, change: number) => {
    setPlayers((prevPlayers) => {
      return prevPlayers.map((player) => {
        if (player.id === playerId) {
          const counterIndex = player.counters.findIndex((c) => c.id === counterId)
          if (counterIndex === -1) {
            return {
              ...player,
              counters: [...player.counters, { id: counterId, value: Math.max(0, change) }],
            }
          } else {
            const newCounters = [...player.counters]
            newCounters[counterIndex] = {
              ...newCounters[counterIndex],
              value: Math.max(0, newCounters[counterIndex].value + change),
            }
            return { ...player, counters: newCounters }
          }
        }
        return player
      })
    })
  }

  const addPlayer = () => {
    if (players.length < 12) {
      const newPlayerId = Math.max(...players.map((p) => p.id), 0) + 1
      const colorIndex = players.length % magicColors.length

      setPlayers([
        ...players,
        {
          id: newPlayerId,
          name: `Jogador ${newPlayerId}`,
          life: startingLife,
          color: magicColors[colorIndex],
          counters: [],
        },
      ])
    }
  }

  const removePlayer = () => {
    if (players.length > 2) {
      setPlayers(players.slice(0, -1))
    }
  }

  const resetGame = () => {
    setPlayers(
      players.map((player) => ({
        ...player,
        life: startingLife,
        counters: [],
      })),
    )
  }

  const toggleCounter = (counterId: string) => {
    setActiveCounters((current) =>
      current.includes(counterId) ? current.filter((id) => id !== counterId) : [...current, counterId],
    )
  }

  // Layout responsivo baseado no número de jogadores
  const getGridLayout = () => {
    if (players.length <= 2) return "grid-cols-1 gap-2"
    if (players.length <= 4) return "grid-cols-2 gap-2"
    if (players.length <= 6) return "grid-cols-2 gap-1"
    if (players.length <= 9) return "grid-cols-3 gap-1"
    return "grid-cols-3 gap-1"
  }

  return (
    <div className="container max-w-lg mx-auto py-2 min-h-screen flex flex-col bg-background">
      {/* <GameHeader title="Magic: The Gathering">
        <div className="flex justify-between items-center gap-2">
          <Button variant="ghost" size="icon" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
        </div>
      </GameHeader> */}

      <GameHeader title="Magic The Gathering">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            {theme === "dark" ? (
              <Sun className="h-3 w-3" />
            ) : (
              <Moon className="h-3 w-3" />
            )}
          </Button>
      </GameHeader>

      {/* Controles de Jogo Compactos */}
      <div className="mb-3 space-y-2">
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant={gameMode === "standard" ? "default" : "outline"}
            size="sm"
            onClick={() => {
              onGameModeChange("standard")
              onStartingLifeChange(20)
            }}
          >
            Standard (20)
          </Button>
          <Button
            variant={gameMode === "commander" ? "default" : "outline"}
            size="sm"
            onClick={() => {
              onGameModeChange("commander")
              onStartingLifeChange(40)
            }}
          >
            Commander (40)
          </Button>
        </div>

        <div className="flex justify-center items-center gap-2">
          <Button variant="outline" size="sm" onClick={addPlayer} disabled={players.length >= 12}>
            <Plus className="h-3 w-3 mr-1" /> Jogador
          </Button>
          <Button variant="outline" size="sm" onClick={removePlayer} disabled={players.length <= 2}>
            <Minus className="h-3 w-3 mr-1" /> Remover
          </Button>
          <Button variant="outline" size="sm" onClick={resetGame}>
            <RotateCcw className="h-3 w-3 mr-1" /> Reset
          </Button>
          <Button variant="outline" size="sm" onClick={() => setShowCounterSettings(true)}>
            <Settings className="h-3 w-3" />
          </Button>
        </div>
      </div>

      <Tabs defaultValue="counter" className="flex-1 flex flex-col" onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-2 mb-3">
          <TabsTrigger value="counter">Contador</TabsTrigger>
          <TabsTrigger value="dice">Dados</TabsTrigger>
        </TabsList>

        <TabsContent value="counter" className="flex-1">
          {/* Widget Central - Todos os Jogadores Visíveis */}
          <div className={cn("grid", getGridLayout(), "h-full")}>
            {players.map((player) => (
              <motion.div
                key={player.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-lg p-2 flex flex-col relative min-h-[180px]"
                style={{
                  background: typeof player.color.color === "string" ? player.color.color : player.color.color,
                  color: player.color.textColor,
                }}
              >
                {/* Header com nome e controles */}
                <div className="flex justify-between items-center mb-2">
                  <Input
                    value={player.name}
                    onChange={(e) => updatePlayerName(player.id, e.target.value)}
                    className="text-xs font-bold bg-transparent border-none p-0 h-auto flex-1"
                    style={{ color: player.color.textColor }}
                  />
                  <div className="flex gap-1">
                    {gameMode === "commander" && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-5 w-5"
                        onClick={() => setCommanderDialogPlayerId(player.id)}
                      >
                        <User className="h-3 w-3" />
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-5 w-5"
                      onClick={() => setColorDialogPlayerId(player.id)}
                    >
                      <Palette className="h-3 w-3" />
                    </Button>
                  </div>
                </div>

                {/* Comandantes (se modo Commander) */}
                {gameMode === "commander" && (player.commander1 || player.commander2) && (
                  <div className="mb-2">
                    {player.commander1 && <div className="text-xs opacity-80 truncate">{player.commander1}</div>}
                    {player.commander2 && <div className="text-xs opacity-80 truncate">{player.commander2}</div>}
                  </div>
                )}

                {/* Vida - Elemento Central */}
                <div className="flex-1 flex flex-col justify-center items-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-7 w-7 bg-background/20 border-background/30"
                      onClick={() => updatePlayerLife(player.id, -1)}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>

                    <div className="flex flex-col items-center">
                      <Heart className="h-4 w-4 text-red-500 mb-1" />
                      <span className="text-xl font-bold">{player.life}</span>
                    </div>

                    <Button
                      variant="outline"
                      size="icon"
                      className="h-7 w-7 bg-background/20 border-background/30"
                      onClick={() => updatePlayerLife(player.id, 1)}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>

                  {/* Botões de vida rápida */}
                  <div className="flex gap-1 mb-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-5 px-2 text-xs bg-background/20 border-background/30"
                      onClick={() => updatePlayerLife(player.id, -5)}
                    >
                      -5
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-5 px-2 text-xs bg-background/20 border-background/30"
                      onClick={() => updatePlayerLife(player.id, 5)}
                    >
                      +5
                    </Button>
                  </div>
                </div>

                {/* Contadores - Todos Visíveis */}
                {activeCounters.length > 0 && (
                  <div className="space-y-1">
                    {counterTypes
                      .filter((counter) => activeCounters.includes(counter.id))
                      .map((counter) => {
                        const counterValue = player.counters.find((c) => c.id === counter.id)?.value || 0
                        if (counterValue === 0) return null
                        return (
                          <div
                            key={counter.id}
                            className="flex items-center justify-between bg-black/10 rounded px-2 py-1"
                          >
                            <div className="flex items-center gap-1">
                              {counter.icon}
                              <span className="text-xs">
                                {counter.name}: {counterValue}
                              </span>
                            </div>
                            <div className="flex gap-1">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-4 w-4 p-0"
                                onClick={() => updatePlayerCounter(player.id, counter.id, -1)}
                              >
                                <Minus className="h-2 w-2" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-4 w-4 p-0"
                                onClick={() => updatePlayerCounter(player.id, counter.id, 1)}
                              >
                                <Plus className="h-2 w-2" />
                              </Button>
                            </div>
                          </div>
                        )
                      })}

                    {/* Botões para adicionar contadores */}
                    <div className="flex flex-wrap gap-1">
                      {counterTypes
                        .filter((counter) => activeCounters.includes(counter.id))
                        .map((counter) => {
                          const counterValue = player.counters.find((c) => c.id === counter.id)?.value || 0
                          if (counterValue > 0) return null
                          return (
                            <Button
                              key={counter.id}
                              variant="ghost"
                              size="sm"
                              className="h-5 px-1 text-xs bg-background/10 border-background/20"
                              onClick={() => updatePlayerCounter(player.id, counter.id, 1)}
                            >
                              {counter.icon}
                            </Button>
                          )
                        })}
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="dice" className="flex-1">
          <DiceRoller />
        </TabsContent>
      </Tabs>

      {/* Dialog de Cores */}
      <Dialog open={colorDialogPlayerId !== null} onOpenChange={() => setColorDialogPlayerId(null)}>
        <DialogContent className="max-w-sm max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Escolher Cor do Deck</DialogTitle>
          </DialogHeader>
          <RadioGroup
            value={players.find((p) => p.id === colorDialogPlayerId)?.color.id}
            onValueChange={(value) => colorDialogPlayerId && updatePlayerColor(colorDialogPlayerId, value)}
            className="grid grid-cols-2 gap-2"
          >
            {magicColors.map((color) => (
              <div key={color.id} className="flex items-center space-x-2">
                <RadioGroupItem value={color.id} id={`color-${color.id}`} className="sr-only" />
                <Label
                  htmlFor={`color-${color.id}`}
                  className="flex flex-col items-center justify-center p-2 rounded-md cursor-pointer border-2 hover:border-primary w-full min-h-[60px]"
                  style={{
                    background: color.color,
                    color: color.textColor,
                    borderColor:
                      players.find((p) => p.id === colorDialogPlayerId)?.color.id === color.id
                        ? "hsl(var(--primary))"
                        : "transparent",
                  }}
                >
                  <div className="w-4 h-4 rounded-full mb-1" />
                  <span className="text-xs text-center">{color.name}</span>
                </Label>
              </div>
            ))}
          </RadioGroup>
        </DialogContent>
      </Dialog>

      {/* Dialog de Comandantes */}
      <Dialog open={commanderDialogPlayerId !== null} onOpenChange={() => setCommanderDialogPlayerId(null)}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Comandantes</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="commander1">Comandante Principal</Label>
              <Input
                id="commander1"
                value={players.find((p) => p.id === commanderDialogPlayerId)?.commander1 || ""}
                onChange={(e) =>
                  commanderDialogPlayerId && updatePlayerCommander(commanderDialogPlayerId, 1, e.target.value)
                }
                placeholder="Nome do comandante"
              />
            </div>
            <div>
              <Label htmlFor="commander2">Segundo Comandante (opcional)</Label>
              <Input
                id="commander2"
                value={players.find((p) => p.id === commanderDialogPlayerId)?.commander2 || ""}
                onChange={(e) =>
                  commanderDialogPlayerId && updatePlayerCommander(commanderDialogPlayerId, 2, e.target.value)
                }
                placeholder="Nome do segundo comandante"
              />
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Dialog de Configuração de Contadores */}
      <Dialog open={showCounterSettings} onOpenChange={setShowCounterSettings}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Configurar Contadores</DialogTitle>
          </DialogHeader>
          <div className="space-y-2">
            {counterTypes.map((counter) => (
              <div
                key={counter.id}
                className={cn(
                  "flex items-center justify-between p-2 rounded-lg cursor-pointer transition-colors",
                  activeCounters.includes(counter.id) ? "bg-primary/20" : "bg-muted hover:bg-muted/80",
                )}
                onClick={() => toggleCounter(counter.id)}
              >
                <div className="flex items-center gap-2">
                  {counter.icon}
                  <span className="text-sm">{counter.name}</span>
                </div>
                <Checkbox
                  checked={activeCounters.includes(counter.id)}
                  onCheckedChange={() => toggleCounter(counter.id)}
                />
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>

    </div>
  )
}
