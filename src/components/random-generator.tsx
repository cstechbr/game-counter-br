"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import GameHeader from "@/components/layout/game-header";
import { motion } from "framer-motion";
import { Dice1Icon as Dice, List, Moon, Sun } from "lucide-react";
import { useTheme } from "./theme-provider";

export default function RandomGenerator() {
  const { theme, setTheme } = useTheme();
  const [singleMin, setSingleMin] = useState(1);
  const [singleMax, setSingleMax] = useState(100);
  const [singleResult, setSingleResult] = useState<number | null>(null);

  const [sequenceMin, setSequenceMin] = useState(1);
  const [sequenceMax, setSequenceMax] = useState(100);
  const [sequenceCount, setSequenceCount] = useState(6);
  const [sequenceResult, setSequenceResult] = useState<number[]>([]);
  const [allowRepeat, setAllowRepeat] = useState(true);

  const generateSingle = () => {
    const min = Math.min(singleMin, singleMax);
    const max = Math.max(singleMin, singleMax);
    const result = Math.floor(Math.random() * (max - min + 1)) + min;
    setSingleResult(result);
  };

  const generateSequence = () => {
    const min = Math.min(sequenceMin, sequenceMax);
    const max = Math.max(sequenceMin, sequenceMax);
    const count = Math.min(sequenceCount, max - min + 1);

    if (!allowRepeat && count > max - min + 1) {
      // Não é possível gerar tantos números únicos
      return;
    }

    const numbers: number[] = [];
    let attempts = 0;
    const maxAttempts = 1000; // Evitar loop infinito

    while (numbers.length < count && attempts < maxAttempts) {
      const num = Math.floor(Math.random() * (max - min + 1)) + min;
      if (allowRepeat || !numbers.includes(num)) {
        numbers.push(num);
      }
      attempts++;
    }

    setSequenceResult(numbers.sort((a, b) => a - b));
  };

  return (
    <div className="container min-h-screen max-w-md mx-auto py-4 px-4 flex flex-col justify-start items-center">
      <GameHeader title="Gerador de Números Aleatórios">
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

      <Tabs
        defaultValue="single"
        className="space-y-4 flex justify-center items-center"
      >
        <TabsList className="grid grid-cols-2">
          <TabsTrigger value="single">
            <Dice className="h-4 w-4 mr-2" />
            Número Único
          </TabsTrigger>
          <TabsTrigger value="sequence">
            <List className="h-4 w-4 mr-2" />
            Sequência
          </TabsTrigger>
        </TabsList>

        <TabsContent value="single">
          <Card className="p-4">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Mínimo</Label>
                  <Input
                    type="number"
                    value={singleMin}
                    onChange={(e) =>
                      setSingleMin(Number.parseInt(e.target.value) || 0)
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label>Máximo</Label>
                  <Input
                    type="number"
                    value={singleMax}
                    onChange={(e) =>
                      setSingleMax(Number.parseInt(e.target.value) || 0)
                    }
                  />
                </div>
              </div>

              <Button onClick={generateSingle} className="w-full">
                Gerar Número
              </Button>

              {singleResult !== null && (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center"
                >
                  <div className="text-4xl font-bold">{singleResult}</div>
                </motion.div>
              )}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="sequence">
          <Card className="p-4">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Mínimo</Label>
                  <Input
                    type="number"
                    value={sequenceMin}
                    onChange={(e) =>
                      setSequenceMin(Number.parseInt(e.target.value) || 0)
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label>Máximo</Label>
                  <Input
                    type="number"
                    value={sequenceMax}
                    onChange={(e) =>
                      setSequenceMax(Number.parseInt(e.target.value) || 0)
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Quantidade de Números</Label>
                <Input
                  type="number"
                  value={sequenceCount}
                  onChange={(e) =>
                    setSequenceCount(Number.parseInt(e.target.value) || 0)
                  }
                />
              </div>

              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="allowRepeat"
                  checked={allowRepeat}
                  onChange={(e) => setAllowRepeat(e.target.checked)}
                  className="rounded border-gray-300"
                />
                <Label htmlFor="allowRepeat">Permitir números repetidos</Label>
              </div>

              <Button onClick={generateSequence} className="w-full">
                Gerar Sequência
              </Button>

              {sequenceResult.length > 0 && (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center"
                >
                  <div className="flex flex-wrap gap-2 justify-center">
                    {sequenceResult.map((num, index) => (
                      <div
                        key={index}
                        className="bg-primary/10 rounded-lg px-3 py-2 font-mono text-lg"
                      >
                        {num}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
