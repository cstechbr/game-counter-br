"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import GameHeader from "@/components/layout/game-header";
import { useTheme } from "./theme-provider";
import { Moon, Sun } from "lucide-react";
import DiceSimple from "./dice-simple";
import { useCallback } from "react";

const diceTypes = [
  { sides: 4, name: "d4" },
  { sides: 6, name: "d6" },
  { sides: 8, name: "d8" },
  { sides: 10, name: "d10" },
  { sides: 12, name: "d12" },
  { sides: 20, name: "d20" },
  { sides: 100, name: "d100" },
];

export default function DiceRollerSimple() {
  const [selectedDice, setSelectedDice] = useState(20);
  const [result, setResult] = useState<number | null>(null);
  const [rolling, setRolling] = useState(false);
  const [history, setHistory] = useState<{ type: number; result: number }[]>(
    []
  );
  const { theme, setTheme } = useTheme();
  const [key, setKey] = useState(0); // Para forçar re-renderização do componente 3D quando necessário

  // Função para lidar com erros de WebGL
  useEffect(() => {
    const handleError = (event: ErrorEvent) => {
      if (event.message.includes("WebGL") || event.message.includes("THREE")) {
        console.error("WebGL error detected:", event.message);
        // Forçar re-renderização do componente 3D
        setKey((prev) => prev + 1);
      }
    };

    window.addEventListener("error", handleError);
    return () => window.removeEventListener("error", handleError);
  }, []);

  // Função otimizada para rolar o dado
  const rollDice = useCallback(() => {
    if (rolling) return;

    setRolling(true);

    // Gerar resultado imediatamente, mas mostrar apenas após a animação
    const finalResult = Math.floor(Math.random() * selectedDice) + 1;

    // Definir um timeout mais curto para reduzir a carga no WebGL
    setTimeout(() => {
      setResult(finalResult);
      setRolling(false);
      setHistory((prev) =>
        [{ type: selectedDice, result: finalResult }, ...prev].slice(0, 10)
      );
    }, 1000);
  }, [rolling, selectedDice]);

  // Função para mudar o tipo de dado
  const handleDiceChange = useCallback((sides: number) => {
    setSelectedDice(sides);
    // Resetar o resultado quando mudar o tipo de dado
    setResult(null);
  }, []);

  return (
    <div className="container max-w-4xl mx-auto py-4 min-h-screen flex flex-col">
      <GameHeader title="Rolador de Dados 3D">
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
                onClick={() => handleDiceChange(dice.sides)}
              >
                {dice.name}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <Card className="flex-1 flex items-center justify-center mb-4 relative p-4">
          <div className="w-full h-48">
            {/* Usar key para forçar re-renderização quando necessário */}
            <DiceSimple
              key={key}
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
