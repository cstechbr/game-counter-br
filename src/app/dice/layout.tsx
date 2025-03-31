import type React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rolador de Dados 3D | Game Counter BR",
  description:
    "Simule rolagens de dados para seus jogos favoritos com nosso rolador digital 3D. Perfeito para RPGs, jogos de tabuleiro e qualquer situação que exija aleatoriedade.",
  keywords: [
    "dados 3D",
    "rolador",
    "RPG",
    "jogo de tabuleiro",
    "aleatório",
    "d20",
    "d6",
  ],
};

export default function DiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="container mx-auto">{children}</div>;
}
