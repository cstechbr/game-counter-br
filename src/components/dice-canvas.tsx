"use client";

import { useEffect, useRef } from "react";

interface DiceCanvasProps {
  type: number;
  result: number | null;
  rolling: boolean;
}

export default function DiceCanvas({ type, result, rolling }: DiceCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Limpar o canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Configurações comuns
    ctx.strokeStyle = "hsl(var(--primary))";
    ctx.lineWidth = 2;
    ctx.fillStyle = rolling
      ? "hsl(var(--primary) / 0.2)"
      : "hsl(var(--primary) / 0.1)";

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const size = Math.min(canvas.width, canvas.height) * 0.4;

    // Desenhar o dado baseado no tipo
    switch (type) {
      case 4:
        drawD4(ctx, centerX, centerY, size);
        break;
      case 6:
        drawD6(ctx, centerX, centerY, size);
        break;
      case 8:
        drawD8(ctx, centerX, centerY, size);
        break;
      case 10:
        drawD10(ctx, centerX, centerY, size);
        break;
      case 12:
        drawD12(ctx, centerX, centerY, size);
        break;
      case 20:
        drawD20(ctx, centerX, centerY, size);
        break;
    }

    // Desenhar o resultado
    if (result !== null && !rolling) {
      ctx.fillStyle = "hsl(var(--primary))";
      ctx.font = "bold 24px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(result.toString(), centerX, centerY);
    }
  }, [type, result, rolling]);

  return (
    <canvas
      ref={canvasRef}
      width={200}
      height={200}
      className="w-full h-full"
    />
  );
}

// Funções auxiliares para desenhar cada tipo de dado
function drawD4(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number
) {
  ctx.beginPath();
  ctx.moveTo(x, y - size);
  ctx.lineTo(x - size, y + size);
  ctx.lineTo(x + size, y + size);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

function drawD6(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number
) {
  ctx.beginPath();
  ctx.rect(x - size, y - size, size * 2, size * 2);
  ctx.fill();
  ctx.stroke();
}

function drawD8(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number
) {
  ctx.beginPath();
  const points = 8;
  const angle = (Math.PI * 2) / points;

  for (let i = 0; i < points; i++) {
    const px = x + Math.cos(angle * i) * size;
    const py = y + Math.sin(angle * i) * size;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }

  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

function drawD10(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number
) {
  ctx.beginPath();
  const points = 10;
  const angle = (Math.PI * 2) / points;

  for (let i = 0; i < points; i++) {
    const px = x + Math.cos(angle * i) * size;
    const py = y + Math.sin(angle * i) * size;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }

  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

function drawD12(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number
) {
  ctx.beginPath();
  const points = 12;
  const angle = (Math.PI * 2) / points;

  for (let i = 0; i < points; i++) {
    const px = x + Math.cos(angle * i) * size;
    const py = y + Math.sin(angle * i) * size;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }

  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

function drawD20(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number
) {
  ctx.beginPath();
  const points = 20;
  const angle = (Math.PI * 2) / points;

  for (let i = 0; i < points; i++) {
    const r = i % 2 === 0 ? size : size * 0.6;
    const px = x + Math.cos(angle * i) * r;
    const py = y + Math.sin(angle * i) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }

  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}
