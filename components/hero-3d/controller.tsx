"use client";

import { Float } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import * as THREE from "three";
import type { ScenePalette } from "./palette";

/**
 * Controller estilo PlayStation low-poly flotando.
 * Interactividad:
 *  - Hover: botones se iluminan
 *  - Click: pulso corto
 */
export function Controller({
  position = [-6, 4.5, 1] as [number, number, number],
  palette,
}: {
  position?: [number, number, number];
  palette: ScenePalette;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [hover, setHover] = useState(false);
  const [pulse, setPulse] = useState(0);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    // Oscilación limitada en Y (no rotación continua) para que la cara con
    // los botones mire SIEMPRE hacia la cámara con pequeño vaivén.
    groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.4;
    if (pulse > 0) setPulse((p) => Math.max(0, p - delta * 2));
  });

  const buttonIntensity = hover ? 1.4 + pulse : 0.5;

  // Botones triángulo/círculo/cuadrado/equis (colores PS clásicos)
  const buttons: {
    pos: [number, number, number];
    color: string;
  }[] = [
    { pos: [0.75, 0.15, 0.35], color: "#ff6b9e" }, // círculo rosa (grana)
    { pos: [0.6, 0.15, 0.5], color: "#6ec5e0" }, // cuadrado celeste
    { pos: [0.9, 0.15, 0.5], color: "#ffed02" }, // triángulo amarillo
    { pos: [0.75, 0.15, 0.65], color: "#a5d8e8" }, // equis
  ];

  return (
    <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.8}>
      <group
        ref={groupRef}
        position={position}
        rotation={[-0.35, 0, -0.1]}
        scale={1.5}
        onPointerEnter={(e) => {
          e.stopPropagation();
          setHover(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerLeave={() => {
          setHover(false);
          document.body.style.cursor = "";
        }}
        onClick={(e) => {
          e.stopPropagation();
          setPulse(1);
        }}
      >
        {/* Cuerpo central */}
        <mesh>
          <boxGeometry args={[1.4, 0.35, 0.9]} />
          <meshStandardMaterial
            color={palette.controllerBody}
            flatShading
            roughness={0.35}
            metalness={0.4}
            emissive={palette.controllerBody}
            emissiveIntensity={0.25}
          />
        </mesh>

        {/* Agarres (izquierda/derecha) — esferas semiachatadas */}
        <mesh position={[-0.85, -0.05, 0]} scale={[1, 0.8, 1.2]}>
          <sphereGeometry args={[0.35, 12, 12]} />
          <meshStandardMaterial
            color={palette.controllerBody}
            flatShading
            roughness={0.4}
            metalness={0.3}
          />
        </mesh>
        <mesh position={[0.85, -0.05, 0]} scale={[1, 0.8, 1.2]}>
          <sphereGeometry args={[0.35, 12, 12]} />
          <meshStandardMaterial
            color={palette.controllerBody}
            flatShading
            roughness={0.4}
            metalness={0.3}
          />
        </mesh>

        {/* D-pad (cruz izquierda) */}
        <mesh position={[-0.75, 0.15, 0.4]}>
          <boxGeometry args={[0.28, 0.08, 0.08]} />
          <meshStandardMaterial
            color={palette.controllerAccent}
            flatShading
            emissive={palette.controllerAccent}
            emissiveIntensity={buttonIntensity * 0.6}
          />
        </mesh>
        <mesh position={[-0.75, 0.15, 0.4]}>
          <boxGeometry args={[0.08, 0.08, 0.28]} />
          <meshStandardMaterial
            color={palette.controllerAccent}
            flatShading
            emissive={palette.controllerAccent}
            emissiveIntensity={buttonIntensity * 0.6}
          />
        </mesh>

        {/* Joysticks (dos cilindros) */}
        <mesh position={[-0.35, 0.15, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.13, 0.13, 0.1, 10]} />
          <meshStandardMaterial
            color="#1a1a28"
            flatShading
            roughness={0.5}
          />
        </mesh>
        <mesh position={[0.35, 0.15, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.13, 0.13, 0.1, 10]} />
          <meshStandardMaterial
            color="#1a1a28"
            flatShading
            roughness={0.5}
          />
        </mesh>

        {/* Botones (triángulo, círculo, cuadrado, X) */}
        {buttons.map((b, i) => (
          <mesh key={i} position={b.pos}>
            <sphereGeometry args={[0.07, 10, 10]} />
            <meshStandardMaterial
              color={b.color}
              emissive={b.color}
              emissiveIntensity={buttonIntensity}
              toneMapped={false}
            />
          </mesh>
        ))}

        {/* Barra de luz superior (lightbar tipo DualSense) */}
        <mesh position={[0, 0.2, -0.46]}>
          <boxGeometry args={[0.6, 0.04, 0.02]} />
          <meshStandardMaterial
            color={palette.controllerAccent}
            emissive={palette.controllerAccent}
            emissiveIntensity={0.8 + pulse}
            toneMapped={false}
          />
        </mesh>
      </group>
    </Float>
  );
}
