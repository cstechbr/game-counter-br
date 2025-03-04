"use client";
import { useState, useEffect } from "react";
import DiceRollerSimple from "./dice-roller-simple";
import DiceRollerFallback from "./dice-roller-fallback";

export default function DiceRoller() {
  const [webGLSupported, setWebGLSupported] = useState(true);

  // Verificar suporte a WebGL
  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      setWebGLSupported(!!gl);
    } catch (e) {
      console.error("WebGL not supported:", e);
      setWebGLSupported(false);
    }
  }, []);

  // Usar fallback se WebGL não for suportado
  return webGLSupported ? <DiceRollerSimple /> : <DiceRollerFallback />;
}
