"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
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
  Flame,
  Snowflake,
  Target,
  Skull,
  Moon,
  Sun,
} from "lucide-react";
import DiceRoller from "@/components/dice-roller";
import { cn } from "@/lib/utils";
import GameHeader from "@/components/layout/game-header";
import TurnTimer from "./turn-timer";
import { useTheme } from "./theme-provider";

// Tipos de contadores do Magic
const counterTypes = [
  {
    id: "commander",
    name: "Dano de Comandante",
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
    name: "Atordoamento",
    icon: <Target className="h-3 w-3 text-pink-500" />,
  },
  // { id: "loyalty", name: "Lealdade", icon: <Heart className="h-3 w-3 text-red-500" /> },
  // { id: "storm", name: "Tempestade", icon: <Flame className="h-3 w-3 text-orange-500" /> },
  // { id: "ice", name: "Gelo", icon: <Snowflake className="h-3 w-3 text-cyan-500" /> },
];

// Cores do Magic (incluindo tricolores)
const magicColors = [
  // Monocores
  { id: "white", name: "Branco", color: "#f9fafb", textColor: "#1f2937" },
  { id: "blue", name: "Azul", color: "#1d4ed8", textColor: "#ffffff" },
  { id: "black", name: "Preto", color: "#1f2937", textColor: "#ffffff" },
  { id: "red", name: "Vermelho", color: "#dc2626", textColor: "#ffffff" },
  { id: "green", name: "Verde", color: "#15803d", textColor: "#ffffff" },

  // Guildas (Bicores)
  {
    id: "azorius",
    name: "Azorius (W/U)",
    color: "linear-gradient(135deg, #f9fafb, #1d4ed8)",
    textColor: "#ffffff",
  },
  {
    id: "dimir",
    name: "Dimir (U/B)",
    color: "linear-gradient(135deg, #1d4ed8, #1f2937)",
    textColor: "#ffffff",
  },
  {
    id: "rakdos",
    name: "Rakdos (B/R)",
    color: "linear-gradient(135deg, #1f2937, #dc2626)",
    textColor: "#ffffff",
  },
  {
    id: "gruul",
    name: "Gruul (R/G)",
    color: "linear-gradient(135deg, #dc2626, #15803d)",
    textColor: "#ffffff",
  },
  {
    id: "selesnya",
    name: "Selesnya (G/W)",
    color: "linear-gradient(135deg, #15803d, #f9fafb)",
    textColor: "#1f2937",
  },
  {
    id: "orzhov",
    name: "Orzhov (W/B)",
    color: "linear-gradient(135deg, #f9fafb, #1f2937)",
    textColor: "#ffffff",
  },
  {
    id: "izzet",
    name: "Izzet (U/R)",
    color: "linear-gradient(135deg, #1d4ed8, #dc2626)",
    textColor: "#ffffff",
  },
  {
    id: "golgari",
    name: "Golgari (B/G)",
    color: "linear-gradient(135deg, #1f2937, #15803d)",
    textColor: "#ffffff",
  },
  {
    id: "boros",
    name: "Boros (R/W)",
    color: "linear-gradient(135deg, #dc2626, #f9fafb)",
    textColor: "#1f2937",
  },
  {
    id: "simic",
    name: "Simic (G/U)",
    color: "linear-gradient(135deg, #15803d, #1d4ed8)",
    textColor: "#ffffff",
  },

  // Shards e Wedges (Tricolores)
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
    name: "Naya (W/R/G)",
    color: "linear-gradient(135deg, #f9fafb, #dc2626, #15803d)",
    textColor: "#ffffff",
  },
];

interface Player {
  id: number;
  name: string;
  life: number;
  counters: { id: string; value: number }[];
  color: (typeof magicColors)[0];
  commander1?: string;
  commander2?: string;
}

interface MagicCounterProps {
  gameMode: "standard" | "commander";
  startingLife: number;
  onGameModeChange: (mode: "standard" | "commander") => void;
  onStartingLifeChange: (life: number) => void;
}

export default function MagicCounter({
  gameMode,
  startingLife,
  onGameModeChange,
  onStartingLifeChange,
}: MagicCounterProps) {
  const [players, setPlayers] = useState<Player[]>([]);
  const [activeTab, setActiveTab] = useState("counter");
  const [colorDialogPlayerId, setColorDialogPlayerId] = useState<number | null>(
    null
  );
  const [activeCounters, setActiveCounters] = useState<string[]>(
    counterTypes.map((c) => c.id)
  );
  const [showCounterSettings, setShowCounterSettings] = useState(false);
  const { theme, setTheme } = useTheme();

  // Inicializar jogadores
  useEffect(() => {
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
    ]);
  }, [startingLife]);

  const updatePlayerLife = (playerId: number, change: number) => {
    setPlayers(
      players.map((player) => {
        if (player.id === playerId) {
          return {
            ...player,
            life: Math.max(0, player.life + change),
          };
        }
        return player;
      })
    );
  };

  const updatePlayerName = (playerId: number, name: string) => {
    setPlayers(
      players.map((player) => {
        if (player.id === playerId) {
          return {
            ...player,
            name,
          };
        }
        return player;
      })
    );
  };

  const updatePlayerCommander = (
    playerId: number,
    commanderNumber: 1 | 2,
    name: string
  ) => {
    setPlayers(
      players.map((player) => {
        if (player.id === playerId) {
          return {
            ...player,
            [commanderNumber === 1 ? "commander1" : "commander2"]: name,
          };
        }
        return player;
      })
    );
  };

  const updatePlayerColor = (playerId: number, colorId: string) => {
    setPlayers(
      players.map((player) => {
        if (player.id === playerId) {
          const newColor =
            magicColors.find((c) => c.id === colorId) || player.color;
          return {
            ...player,
            color: newColor,
          };
        }
        return player;
      })
    );
    setColorDialogPlayerId(null); // Fecha o diálogo após selecionar a cor
  };

  const updatePlayerCounter = (
    playerId: number,
    counterId: string,
    change: number
  ) => {
    setPlayers((prevPlayers) => {
      return prevPlayers.map((player) => {
        if (player.id === playerId) {
          const counterIndex = player.counters.findIndex(
            (c) => c.id === counterId
          );
          if (counterIndex === -1) {
            return {
              ...player,
              counters: [...player.counters, { id: counterId, value: change }],
            };
          } else {
            const newCounters = [...player.counters];
            newCounters[counterIndex] = {
              ...newCounters[counterIndex],
              value: Math.max(0, newCounters[counterIndex].value + change),
            };
            return { ...player, counters: newCounters };
          }
        }
        return player;
      });
    });
  };

  const addPlayer = () => {
    if (players.length < 10) {
      const newPlayerId = players.length + 1;
      const colorIndex = (newPlayerId - 1) % magicColors.length;

      setPlayers([
        ...players,
        {
          id: newPlayerId,
          name: `Jogador ${newPlayerId}`,
          life: startingLife,
          color: magicColors[colorIndex],
          counters: [],
        },
      ]);
    }
  };

  const removePlayer = () => {
    if (players.length > 2) {
      setPlayers(players.slice(0, -1));
    }
  };

  const resetGame = () => {
    setPlayers(
      players.map((player) => ({
        ...player,
        life: startingLife,
        counters: [],
      }))
    );
  };

  const toggleCounter = (counterId: string) => {
    setActiveCounters((current) =>
      current.includes(counterId)
        ? current.filter((id) => id !== counterId)
        : [...current, counterId]
    );
  };

  return (
    <div className="container max-w-4xl mx-auto py-4 min-h-screen flex flex-col">
      <GameHeader title="Magic: The Gathering">
        <div className="flex justify-between items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </Button>
        </div>
      </GameHeader>

      <div className="mb-4">
        <div className="grid grid-cols-2 gap-2 mb-4">
          <Button
            variant={gameMode === "standard" ? "default" : "outline"}
            onClick={() => {
              onGameModeChange("standard");
              onStartingLifeChange(20);
            }}
          >
            Standard (20 vida)
          </Button>
          <Button
            variant={gameMode === "commander" ? "default" : "outline"}
            onClick={() => {
              onGameModeChange("commander");
              onStartingLifeChange(40);
            }}
          >
            Commander (40 vida)
          </Button>
        </div>

        {gameMode === "standard" && (
          <div className="grid grid-cols-5 gap-2">
            {[20, 30, 40, 50, 60].map((life) => (
              <Button
                key={life}
                variant={startingLife === life ? "default" : "outline"}
                onClick={() => onStartingLifeChange(life)}
              >
                {life}
              </Button>
            ))}
          </div>
        )}
      </div>

      <Tabs
        defaultValue="counter"
        className="flex-1 flex flex-col"
        onValueChange={setActiveTab}
      >
        <TabsList className="grid grid-cols-2">
          <TabsTrigger value="counter">Contador</TabsTrigger>
          <TabsTrigger value="dice">Dados</TabsTrigger>
          {/* <TabsTrigger value="turntimer">Turno Timer</TabsTrigger> */}
        </TabsList>

        <TabsContent value="counter" className="flex-1 flex flex-col">
          <div className="flex flex-wrap justify-center items-center gap-2 mb-4">
            <Button
              variant="outline"
              size="sm"
              onClick={addPlayer}
              disabled={players.length >= 10}
            >
              <Plus className="h-4 w-4 mr-1" /> Jogador
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={removePlayer}
              disabled={players.length <= 2}
            >
              <Minus className="h-4 w-4 mr-1" /> Jogador
            </Button>
            <Button variant="outline" size="sm" onClick={resetGame}>
              Reiniciar
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowCounterSettings(true)}
            >
              Marcadores
              {/* <Settings className="h-5 w-5" /> */}
            </Button>
          </div>

          <div
            // className={cn(
            //   "grid gap-4 flex-1",
            //   players.length <= 2 ? "grid-cols-1" : players.length <= 4 ? "grid-cols-2" : "grid-cols-3",
            // )}
            className="flex flex-col justify-center gap-4"
          >
            {players.map((player) => (
              <motion.div
                key={player.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="rounded-lg p-4 flex flex-col items-center relative"
                style={{
                  background:
                    typeof player.color.color === "string"
                      ? player.color.color
                      : player.color.color,
                  color: player.color.textColor,
                }}
              >
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2"
                  onClick={() => setColorDialogPlayerId(player.id)}
                >
                  <Palette className="h-4 w-4" />
                </Button>

                <Input
                  value={player.name}
                  onChange={(e) => updatePlayerName(player.id, e.target.value)}
                  className="text-xl font-bold text-center bg-transparent border-none mb-2"
                />

                {gameMode === "commander" && (
                  <div className="space-y-2 mb-4 w-full">
                    <Input
                      value={player.commander1 || ""}
                      onChange={(e) =>
                        updatePlayerCommander(player.id, 1, e.target.value)
                      }
                      className="text-sm text-center bg-transparent border-none"
                      placeholder="Nome do Comandante"
                    />
                    <Input
                      value={player.commander2 || ""}
                      onChange={(e) =>
                        updatePlayerCommander(player.id, 2, e.target.value)
                      }
                      className="text-sm text-center bg-transparent border-none"
                      placeholder="Segundo Comandante (opcional)"
                    />
                  </div>
                )}

                {/* Contadores */}
                <div className="grid grid-cols-2 gap-2 w-full mb-4">
                  {counterTypes
                    .filter((counter) => activeCounters.includes(counter.id))
                    .map((counter) => (
                      <div
                        key={counter.id}
                        className="flex flex-col items-center bg-black/10 rounded-lg p-2"
                      >
                        <div className="text-xs mb-1 flex items-center gap-1">
                          {counter.icon} {counter.name}
                        </div>
                        <div className="flex items-center gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() =>
                              updatePlayerCounter(player.id, counter.id, -1)
                            }
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="text-lg font-medium w-6 text-center">
                            {player.counters.find((c) => c.id === counter.id)
                              ?.value || 0}
                          </span>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() =>
                              updatePlayerCounter(player.id, counter.id, 1)
                            }
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                </div>

                <div className="flex items-center justify-center gap-4 mb-2">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-12 w-12 bg-background/20"
                    onClick={() => updatePlayerLife(player.id, -1)}
                  >
                    <Minus className="h-6 w-6" />
                  </Button>

                  <div className="flex items-center gap-2">
                    <Heart className="h-8 w-8 text-red-500" />
                    <span className="text-4xl font-bold">{player.life}</span>
                  </div>

                  <Button
                    variant="outline"
                    size="icon"
                    className="h-12 w-12 bg-background/20"
                    onClick={() => updatePlayerLife(player.id, 1)}
                  >
                    <Plus className="h-6 w-6" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="dice" className="flex-1">
          <DiceRoller />
        </TabsContent>
        {/* <TabsContent value="turntimer" className="flex-1">
          <TurnTimer players={[]}/>
        </TabsContent> */}
      </Tabs>

      <Dialog
        open={colorDialogPlayerId !== null}
        onOpenChange={() => setColorDialogPlayerId(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Escolher Cor do Deck</DialogTitle>
          </DialogHeader>
          <RadioGroup
            value={players.find((p) => p.id === colorDialogPlayerId)?.color.id}
            onValueChange={(value) =>
              colorDialogPlayerId &&
              updatePlayerColor(colorDialogPlayerId, value)
            }
            className="grid grid-cols-3 gap-2"
          >
            {magicColors.map((color) => (
              <div key={color.id} className="flex items-center space-x-2">
                <RadioGroupItem
                  value={color.id}
                  id={`color-${color.id}`}
                  className="sr-only"
                />
                <Label
                  htmlFor={`color-${color.id}`}
                  className="flex flex-col items-center justify-center p-2 rounded-md cursor-pointer border-2 hover:border-primary"
                  style={{
                    background: color.color,
                    color: color.textColor,
                    borderColor:
                      players.find((p) => p.id === colorDialogPlayerId)?.color
                        .id === color.id
                        ? "hsl(var(--primary))"
                        : "transparent",
                  }}
                >
                  <div className="w-8 h-8 rounded-full" />
                  <span className="text-xs mt-1">{color.name}</span>
                </Label>
              </div>
            ))}
          </RadioGroup>
        </DialogContent>
      </Dialog>
      <Dialog open={showCounterSettings} onOpenChange={setShowCounterSettings}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Configurar Contadores</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-2">
            {counterTypes.map((counter) => (
              <div
                key={counter.id}
                className={cn(
                  "flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-colors",
                  activeCounters.includes(counter.id)
                    ? "bg-primary/20"
                    : "bg-muted hover:bg-muted/80"
                )}
                onClick={() => toggleCounter(counter.id)}
              >
                <div className="flex items-center gap-2">
                  {counter.icon}
                  <span>{counter.name}</span>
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
  );
}
