"use client";

import { useEffect } from "react";

export default function DiceDebug() {
  useEffect(() => {
    // Verificar se as bibliotecas necessárias estão disponíveis
    console.log("THREE disponível:", typeof window.THREE !== "undefined");
    console.log("CANNON disponível:", typeof window.CANNON !== "undefined");
    console.log(
      "DiceManager disponível:",
      typeof window.DiceManager !== "undefined"
    );

    // Listar todas as propriedades globais relacionadas aos dados
    if (window.DiceManager) {
      console.log(
        "DiceManager methods:",
        Object.getOwnPropertyNames(window.DiceManager)
      );
    }

    // Verificar as classes de dados disponíveis
    const diceClasses = [
      "DiceD4",
      "DiceD6",
      "DiceD8",
      "DiceD10",
      "DiceD12",
      "DiceD20",
    ];
    diceClasses.forEach((className) => {
      console.log(
        `${className} disponível:`,
        typeof window[className] !== "undefined"
      );
    });
  }, []);

  return null;
}
