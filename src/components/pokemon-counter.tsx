"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import GameHeader from "@/components/layout/game-header";
import { Plus, Minus, Heart, Zap, Sun, Moon } from "lucide-react";
import { useTheme } from "./theme-provider";

// Tipos de energia do Pokémon TCG
const energyTypes = [
  { id: "grass", name: "Planta", color: "#63BC5A" },
  { id: "fire", name: "Fogo", color: "#FF9D55" },
  { id: "water", name: "Água", color: "#5090D6" },
  { id: "lightning", name: "Elétrico", color: "#F4D23C" },
  { id: "psychic", name: "Psíquico", color: "#FA7179" },
  { id: "fighting", name: "Lutador", color: "#CE416B" },
  { id: "darkness", name: "Sombrio", color: "#5A5465" },
  { id: "metal", name: "Metal", color: "#8E8E9F" },
  { id: "fairy", name: "Fada", color: "#EC8FE6" },
  { id: "dragon", name: "Dragão", color: "#0A51C1" },
  { id: "colorless", name: "Incolor", color: "#919AA2" },
];

interface Pokemon {
  id: number;
  name: string;
  hp: number;
  damage: number;
  energies: Record<string, number>;
  status: string[];
  isBenched: boolean;
}

interface Player {
  id: number;
  name: string;
  activePokemon: Pokemon | null;
  benchedPokemon: Pokemon[];
  prizeCards: number;
}

export default function PokemonCounter() {
  const { theme, setTheme } = useTheme();
  const [players, setPlayers] = useState<Player[]>([
    {
      id: 1,
      name: "Jogador 1",
      activePokemon: null,
      benchedPokemon: [],
      prizeCards: 6,
    },
    {
      id: 2,
      name: "Jogador 2",
      activePokemon: null,
      benchedPokemon: [],
      prizeCards: 6,
    },
  ]);

  const updatePlayer = (playerId: number, updates: Partial<Player>) => {
    setPlayers(
      players.map((player) =>
        player.id === playerId ? { ...player, ...updates } : player
      )
    );
  };

  const addPokemon = (playerId: number, isBenched: boolean) => {
    const player = players.find((p) => p.id === playerId);
    if (!player) return;

    const newPokemon: Pokemon = {
      id: Date.now(),
      name: "Novo Pokémon",
      hp: 0,
      damage: 0,
      energies: {},
      status: [],
      isBenched,
    };

    if (isBenched) {
      if (player.benchedPokemon.length < 5) {
        updatePlayer(playerId, {
          benchedPokemon: [...player.benchedPokemon, newPokemon],
        });
      }
    } else {
      updatePlayer(playerId, { activePokemon: newPokemon });
    }
  };

  const updatePokemon = (
    playerId: number,
    pokemonId: number,
    updates: Partial<Pokemon>,
    isBenched: boolean
  ) => {
    const player = players.find((p) => p.id === playerId);
    if (!player) return;

    if (isBenched) {
      const updatedBench = player.benchedPokemon.map((pokemon) =>
        pokemon.id === pokemonId ? { ...pokemon, ...updates } : pokemon
      );
      updatePlayer(playerId, { benchedPokemon: updatedBench });
    } else if (player.activePokemon?.id === pokemonId) {
      updatePlayer(playerId, {
        activePokemon: { ...player.activePokemon, ...updates },
      });
    }
  };

  const updateEnergy = (
    playerId: number,
    pokemonId: number,
    energyType: string,
    change: number,
    isBenched: boolean
  ) => {
    const player = players.find((p) => p.id === playerId);
    if (!player) return;

    const pokemon = isBenched
      ? player.benchedPokemon.find((p) => p.id === pokemonId)
      : player.activePokemon;

    if (!pokemon) return;

    const currentEnergy = pokemon.energies[energyType] || 0;
    const newEnergy = Math.max(0, currentEnergy + change);

    const updatedEnergies = {
      ...pokemon.energies,
      [energyType]: newEnergy,
    };

    updatePokemon(
      playerId,
      pokemonId,
      { energies: updatedEnergies },
      isBenched
    );
  };

  return (
    <div className="container min-h-screen max-w-4xl mx-auto py-4 px-4">
      <GameHeader title="Pokémon TCG Counter">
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
      </GameHeader>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {players.map((player) => (
          <div key={player.id} className="space-y-4">
            <Card className="p-4">
              <div className="flex items-center justify-between mb-4">
                <Input
                  value={player.name}
                  onChange={(e) =>
                    updatePlayer(player.id, { name: e.target.value })
                  }
                  className="text-xl font-bold"
                />
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">Cartas Prêmio:</span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() =>
                      updatePlayer(player.id, {
                        prizeCards: Math.max(0, player.prizeCards - 1),
                      })
                    }
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-8 text-center font-bold">
                    {player.prizeCards}
                  </span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() =>
                      updatePlayer(player.id, {
                        prizeCards: Math.min(6, player.prizeCards + 1),
                      })
                    }
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Pokémon Ativo */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold">Pokémon Ativo</h3>
                  {!player.activePokemon && (
                    <Button onClick={() => addPokemon(player.id, false)}>
                      Adicionar Pokémon
                    </Button>
                  )}
                </div>

                {player.activePokemon && (
                  <PokemonCard
                    pokemon={player.activePokemon}
                    onUpdate={(updates) =>
                      updatePokemon(
                        player.id,
                        player.activePokemon!.id,
                        updates,
                        false
                      )
                    }
                    onEnergyChange={(type, change) =>
                      updateEnergy(
                        player.id,
                        player.activePokemon!.id,
                        type,
                        change,
                        false
                      )
                    }
                  />
                )}
              </div>

              {/* Banco de Pokémon */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold">Banco</h3>
                  <Button
                    onClick={() => addPokemon(player.id, true)}
                    disabled={player.benchedPokemon.length >= 5}
                  >
                    Adicionar ao Banco
                  </Button>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {player.benchedPokemon.map((pokemon) => (
                    <PokemonCard
                      key={pokemon.id}
                      pokemon={pokemon}
                      onUpdate={(updates) =>
                        updatePokemon(player.id, pokemon.id, updates, true)
                      }
                      onEnergyChange={(type, change) =>
                        updateEnergy(player.id, pokemon.id, type, change, true)
                      }
                      compact
                    />
                  ))}
                </div>
              </div>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}

interface PokemonCardProps {
  pokemon: Pokemon;
  onUpdate: (updates: Partial<Pokemon>) => void;
  onEnergyChange: (type: string, change: number) => void;
  compact?: boolean;
}

function PokemonCard({
  pokemon,
  onUpdate,
  onEnergyChange,
  compact,
}: PokemonCardProps) {
  return (
    <Card className="p-4">
      <div className="space-y-4">
        <Input
          value={pokemon.name}
          onChange={(e) => onUpdate({ name: e.target.value })}
          className="text-lg font-bold"
          placeholder="Nome do Pokémon"
        />

        <div className="grid grid-cols-2 gap-4">
          {/* HP */}
          <div className="space-y-1">
            <label className="text-sm font-medium flex items-center gap-1">
              <Heart className="h-4 w-4 text-red-500" /> HP
            </label>
            <div className="flex items-center gap-2">
              <Input
                type="number"
                value={pokemon.hp || ""}
                onChange={(e) => onUpdate({ hp: Number(e.target.value) || 0 })}
                className="w-20"
              />
            </div>
          </div>

          {/* Dano */}
          <div className="space-y-1">
            <label className="text-sm font-medium">Dano</label>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() =>
                  onUpdate({ damage: Math.max(0, pokemon.damage - 10) })
                }
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="text-lg font-bold w-12 text-center">
                {pokemon.damage}
              </span>
              <Button
                variant="outline"
                size="icon"
                onClick={() => onUpdate({ damage: pokemon.damage + 10 })}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Energias */}
        <div className="space-y-2">
          <label className="text-sm font-medium flex items-center gap-1">
            <Zap className="h-4 w-4 text-yellow-500" /> Energias
          </label>
          <div className="grid grid-cols-2 gap-2">
            {energyTypes.map((energy) => (
              <div
                key={energy.id}
                className="flex items-center gap-2 p-2 rounded-lg"
                style={{ backgroundColor: `${energy.color}20` }}
              >
                <div
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: energy.color }}
                />
                <span className="text-sm flex-1">{energy.name}</span>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6"
                    onClick={() => onEnergyChange(energy.id, -1)}
                  >
                    <Minus className="h-3 w-3" />
                  </Button>
                  <span className="w-6 text-center">
                    {pokemon.energies[energy.id] || 0}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6"
                    onClick={() => onEnergyChange(energy.id, 1)}
                  >
                    <Plus className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}
