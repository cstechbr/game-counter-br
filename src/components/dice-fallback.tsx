"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";

interface DiceFallbackProps {
  type: number;
  result: number | null;
  rolling: boolean;
}

// Componente de fallback para quando o WebGL falhar completamente
export default function DiceFallback({
  type,
  result,
  rolling,
}: DiceFallbackProps) {
  const [rotation, setRotation] = useState(0);

  // Animação simples usando CSS
  useEffect(() => {
    if (!rolling) return;

    const interval = setInterval(() => {
      setRotation((prev) => (prev + 15) % 360);
    }, 50);

    return () => clearInterval(interval);
  }, [rolling]);

  return (
    <Card
      className="w-full h-full flex items-center justify-center"
      style={{
        transform: rolling ? `rotate(${rotation}deg)` : "none",
        transition: "transform 0.2s ease-in-out",
      }}
    >
      <div className="text-center">
        <div className="text-4xl font-bold mb-2">d{type}</div>
        {result !== null && !rolling && (
          <div className="text-3xl">{result}</div>
        )}
      </div>
    </Card>
  );
}
