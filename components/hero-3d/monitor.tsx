"use client";

import { Float } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import * as THREE from "three";
import type { ScenePalette } from "./palette";

/**
 * Monitor low-poly flotando.
 * Interactividad:
 *  - Hover: aumenta emissive intensity de la pantalla
 *  - Click: pequeño bounce + cambia el color de la pantalla por un instante
 */
export function Monitor({
  position = [6.5, 1.5, -1] as [number, number, number],
  palette,
}: {
  position?: [number, number, number];
  palette: ScenePalette;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [hover, setHover] = useState(false);
  const [clicked, setClicked] = useState(0);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    // Bounce on click: scale decay back to 1
    const target = clicked > 0 ? 1.08 : 1;
    const current = groupRef.current.scale.x;
    groupRef.current.scale.setScalar(
      current + (target - current) * Math.min(delta * 8, 1),
    );
    if (clicked > 0) setClicked((c) => Math.max(0, c - delta * 3));
  });

  const screenIntensity =
    palette.monitorScreenEmissiveIntensity * (hover ? 1.8 : 1);

  return (
    <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.4}>
      <group
        ref={groupRef}
        position={position}
        rotation={[0, -0.35, 0]}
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
          setClicked(1);
        }}
      >
        {/* Pantalla — box fino con material emissive */}
        <mesh position={[0, 0.6, 0]}>
          <boxGeometry args={[3.2, 2, 0.15]} />
          <meshStandardMaterial
            color={palette.monitorBody}
            flatShading
            roughness={0.5}
            metalness={0.4}
          />
        </mesh>

        {/* Panel de pantalla (sutilmente adelante) */}
        <mesh position={[0, 0.6, 0.085]}>
          <planeGeometry args={[2.9, 1.7]} />
          <meshStandardMaterial
            color={palette.monitorScreen}
            emissive={palette.monitorScreen}
            emissiveIntensity={screenIntensity}
            toneMapped={false}
          />
        </mesh>

        {/* Mini líneas tipo "código" en la pantalla */}
        <group position={[0, 0.6, 0.087]}>
          {[
            { y: 0.55, w: 1.6 },
            { y: 0.35, w: 2.2 },
            { y: 0.15, w: 1.2 },
            { y: -0.05, w: 2 },
            { y: -0.25, w: 1.8 },
            { y: -0.45, w: 1.4 },
          ].map((line, i) => (
            <mesh key={i} position={[-1.3 + line.w / 2, line.y, 0]}>
              <planeGeometry args={[line.w, 0.07]} />
              <meshBasicMaterial color="#0a0a14" transparent opacity={0.55} />
            </mesh>
          ))}
        </group>

        {/* Pie del monitor */}
        <mesh position={[0, -0.5, 0]}>
          <boxGeometry args={[0.5, 0.15, 0.6]} />
          <meshStandardMaterial
            color={palette.monitorBody}
            flatShading
            roughness={0.6}
            metalness={0.3}
          />
        </mesh>
        {/* Base del pie */}
        <mesh position={[0, -0.7, 0]}>
          <boxGeometry args={[1.2, 0.08, 0.8]} />
          <meshStandardMaterial
            color={palette.monitorBody}
            flatShading
            roughness={0.6}
            metalness={0.3}
          />
        </mesh>
      </group>
    </Float>
  );
}
