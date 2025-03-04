"use client";

import type React from "react";

import { useState, useRef, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Text, Environment } from "@react-three/drei";
import * as THREE from "three";

interface DiceSimpleProps {
  type: number;
  result: number | null;
  rolling: boolean;
}

export default function DiceSimple({ type, result, rolling }: DiceSimpleProps) {
  const [contextLost, setContextLost] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Manipulador para recuperar o contexto quando ele for perdido
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      console.log("WebGL context lost, attempting to recover...");
      setContextLost(true);
    };

    const handleContextRestored = () => {
      console.log("WebGL context restored!");
      setContextLost(false);
    };

    canvas.addEventListener("webglcontextlost", handleContextLost);
    canvas.addEventListener("webglcontextrestored", handleContextRestored);

    return () => {
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      canvas.removeEventListener("webglcontextrestored", handleContextRestored);
    };
  }, []);

  return (
    <div className="w-full h-full">
      {contextLost ? (
        <div className="w-full h-full flex items-center justify-center">
          <p>Recuperando renderização 3D...</p>
        </div>
      ) : (
        <Canvas
          ref={canvasRef}
          shadows
          camera={{ position: [0, 2, 5], fov: 50 }}
          gl={{
            powerPreference: "default",
            antialias: true,
            alpha: true,
            preserveDrawingBuffer: true,
            failIfMajorPerformanceCaveat: false,
            // Configurações para evitar perda de contexto
            logarithmicDepthBuffer: true,
            // Limitar a taxa de quadros para reduzir o uso de GPU
            precision: "highp",
          }}
          // Reduzir a taxa de quadros para economizar recursos
          frameloop="demand"
          // Desativar a renderização contínua quando não estiver em foco
          onCreated={({ gl }) => {
            gl.setClearColor(new THREE.Color(0, 0, 0), 0);
          }}
        >
          <ContextHandler>
            <ambientLight intensity={0.5} />
            <spotLight
              position={[10, 10, 10]}
              angle={0.15}
              penumbra={1}
              intensity={1}
              castShadow
            />
            <Scene type={type} result={result} rolling={rolling} />
            <Environment preset="studio" />
          </ContextHandler>
        </Canvas>
      )}
    </div>
  );
}

// Componente para lidar com a perda de contexto
function ContextHandler({ children }: { children: React.ReactNode }) {
  const { gl } = useThree();

  useEffect(() => {
    // Configurar o renderer para lidar melhor com a perda de contexto
    gl.localClippingEnabled = true;

    // Reduzir a precisão para melhorar o desempenho
    if (gl.capabilities.precision === "highp") {
      console.log("Using high precision rendering");
    } else {
      console.log(
        "Using medium/low precision rendering for better performance"
      );
    }

    // Limpar recursos não utilizados
    return () => {
      gl.dispose();
    };
  }, [gl]);

  return <>{children}</>;
}

function Scene({ type, result, rolling }: DiceSimpleProps) {
  // Usar useFrame para controlar quando renderizar
  useFrame(
    (_, delta) => {
      // Limitar a taxa de quadros quando não estiver rolando
      if (!rolling && delta < 0.1) return false;
      return true;
    },
    [rolling]
  );

  return (
    <>
      <Floor />
      <SimpleDice type={type} result={result} rolling={rolling} />
    </>
  );
}

function Floor() {
  return (
    <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]}>
      <planeGeometry args={[10, 10]} />
      <meshStandardMaterial
        color="#f0f0f0"
        roughness={0.4}
        metalness={0.1}
        transparent
        opacity={0.5}
      />
    </mesh>
  );
}

function SimpleDice({ type, result, rolling }: DiceSimpleProps) {
  const diceRef = useRef<THREE.Mesh>(null);
  const [rotation, setRotation] = useState([0, 0, 0]);
  const [animating, setAnimating] = useState(false);

  // Inicializa uma rotação aleatória quando o estado de rolling muda
  useEffect(() => {
    if (rolling && !animating) {
      setAnimating(true);
      setRotation([
        Math.random() * Math.PI * 2,
        Math.random() * Math.PI * 2,
        Math.random() * Math.PI * 2,
      ]);
    } else if (!rolling) {
      setAnimating(false);
    }
  }, [rolling, animating]);

  // Anima a rotação do dado com menos intensidade
  useFrame((_, delta) => {
    if (!diceRef.current) return;

    // Limitar a taxa de atualização para economizar recursos
    const speedFactor = delta * 60; // Normalizar para 60fps

    if (rolling) {
      // Rotação mais suave durante o rolling
      diceRef.current.rotation.x += 0.03 * speedFactor;
      diceRef.current.rotation.y += 0.04 * speedFactor;
      diceRef.current.rotation.z += 0.02 * speedFactor;
    } else {
      // Suavemente move para a rotação final com menos intensidade
      diceRef.current.rotation.x = THREE.MathUtils.lerp(
        diceRef.current.rotation.x,
        rotation[0],
        0.05 * speedFactor
      );
      diceRef.current.rotation.y = THREE.MathUtils.lerp(
        diceRef.current.rotation.y,
        rotation[1],
        0.05 * speedFactor
      );
      diceRef.current.rotation.z = THREE.MathUtils.lerp(
        diceRef.current.rotation.z,
        rotation[2],
        0.05 * speedFactor
      );
    }
  });

  // Usar geometrias mais simples para melhorar o desempenho
  return (
    <group position={[0, 0, 0]}>
      <mesh ref={diceRef} castShadow>
        {getDiceGeometry(type)}
        <meshStandardMaterial
          color={rolling ? "#ff4500" : "#ff6347"}
          roughness={0.3}
          metalness={0.7}
        />
        {result !== null && !rolling && (
          <Text
            position={[0, 0, 1.2]}
            rotation={[0, 0, 0]}
            fontSize={0.5}
            color="white"
            anchorX="center"
            anchorY="middle"
          >
            {result}
          </Text>
        )}
      </mesh>
    </group>
  );
}

// Geometrias simplificadas para melhor desempenho
function getDiceGeometry(type: number) {
  switch (type) {
    case 4:
      return <tetrahedronGeometry args={[1, 0]} />;
    case 6:
      return <boxGeometry args={[1, 1, 1]} />;
    case 8:
      return <octahedronGeometry args={[1, 0]} />;
    case 10:
      // Simplificar o d10 para melhorar o desempenho
      return <cylinderGeometry args={[0.5, 1, 1.2, 8]} />;
    case 12:
      return <dodecahedronGeometry args={[1, 0]} />;
    case 20:
      return <icosahedronGeometry args={[1, 0]} />;
    case 100:
      // Simplificar o d100
      return <cylinderGeometry args={[1, 1, 0.3, 16]} />;
    default:
      return <boxGeometry args={[1, 1, 1]} />;
  }
}
