"use client";

import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import GameHeader from "@/components/layout/game-header";
import { useTheme } from "./theme-provider";
import { Moon, Sun } from "lucide-react";
import DiceFallback from "./dice-fallback";

const diceTypes = [
  { sides: 4, name: "d4" },
  { sides: 6, name: "d6" },
  { sides: 8, name: "d8" },
  { sides: 10, name: "d10" },
  { sides: 12, name: "d12" },
  { sides: 20, name: "d20" },
  { sides: 100, name: "d100" },
];

// Versão de fallback do rolador de dados (sem WebGL)
export default function DiceRollerFallback() {
  const [selectedDice, setSelectedDice] = useState(20);
  const [result, setResult] = useState<number | null>(null);
  const [rolling, setRolling] = useState(false);
  const [history, setHistory] = useState<{ type: number; result: number }[]>(
    []
  );
  const { theme, setTheme } = useTheme();

  const rollDice = useCallback(() => {
    if (rolling) return;

    setRolling(true);
    const finalResult = Math.floor(Math.random() * selectedDice) + 1;

    setTimeout(() => {
      setResult(finalResult);
      setRolling(false);
      setHistory((prev) =>
        [{ type: selectedDice, result: finalResult }, ...prev].slice(0, 10)
      );
    }, 800);
  }, [rolling, selectedDice]);

  return (
    <div className="container max-w-4xl mx-auto py-4 min-h-screen flex flex-col">
      <GameHeader title="Rolador de Dados">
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

      <div className="flex flex-col flex-1">
        <Tabs defaultValue={`d${selectedDice}`} className="w-full">
          <TabsList className="grid grid-cols-7 w-full">
            {diceTypes.map((dice) => (
              <TabsTrigger
                key={dice.sides}
                value={`d${dice.sides}`}
                onClick={() => setSelectedDice(dice.sides)}
              >
                {dice.name}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <Card className="flex-1 flex items-center justify-center mb-4 relative p-4">
          <div className="w-full h-48">
            <DiceFallback
              type={selectedDice}
              result={result}
              rolling={rolling}
            />
          </div>
        </Card>

        <div className="flex justify-center mb-4">
          <Button
            onClick={rollDice}
            disabled={rolling}
            className="w-40 h-12 text-lg bg-gradient-to-r from-primary to-primary/80"
          >
            {rolling ? "Rolando..." : `Rolar d${selectedDice}`}
          </Button>
        </div>

        {result !== null && (
          <div className="text-center mb-4">
            <h3 className="text-lg font-medium">Resultado:</h3>
            <p className="text-3xl font-bold">{result}</p>
          </div>
        )}

        {history.length > 0 && (
          <Card className="p-3 max-h-32 overflow-y-auto">
            <h3 className="text-sm font-medium mb-2">Histórico</h3>
            <div className="space-y-1">
              {history.map((roll, index) => (
                <div key={index} className="flex justify-between text-sm">
                  <span>d{roll.type}</span>
                  <span className="font-medium">{roll.result}</span>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
