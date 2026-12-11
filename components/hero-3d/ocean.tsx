"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import type { ScenePalette } from "./palette";

/**
 * Océano low-poly con animación sutil de olas.
 * Plano subdividido cuyos vértices se desplazan en Y via useFrame.
 * Las posiciones base se guardan en un useRef para permitir mutación sin
 * tocar el useMemo/geometry (que ESLint flaguea como inmutable).
 */
export function Ocean({ palette }: { palette: ScenePalette }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const basePositions = useRef<Float32Array | null>(null);

  useEffect(() => {
    const geom = meshRef.current?.geometry as THREE.PlaneGeometry | undefined;
    if (!geom) return;
    basePositions.current = new Float32Array(
      geom.attributes.position.array as Float32Array,
    );
  }, []);

  useFrame((state) => {
    const mesh = meshRef.current;
    const base = basePositions.current;
    if (!mesh || !base) return;

    const geom = mesh.geometry as THREE.PlaneGeometry;
    const positions = geom.attributes.position.array as Float32Array;
    const t = state.clock.elapsedTime;

    for (let i = 0; i < positions.length; i += 3) {
      const x = base[i];
      const y = base[i + 1];
      const w1 = Math.sin(x * 0.25 + t * 0.6) * 0.18;
      const w2 = Math.cos(y * 0.3 + t * 0.4) * 0.12;
      positions[i + 2] = w1 + w2;
    }
    geom.attributes.position.needsUpdate = true;
    geom.computeVertexNormals();
  });

  return (
    <mesh
      ref={meshRef}
      position={[0, -2, -12]}
      rotation={[-Math.PI / 2, 0, 0]}
    >
      <planeGeometry args={[120, 80, 48, 32]} />
      <meshStandardMaterial
        color={palette.oceanColor}
        flatShading
        roughness={0.4}
        metalness={0.2}
        emissive={palette.oceanHighlight}
        emissiveIntensity={0.15}
      />
    </mesh>
  );
}

/**
 * Playa que se extiende por debajo y alrededor de la duna del setup.
 * Dos planos:
 *   1. Playa principal — grande, delante del agua, color arena base
 *   2. Franja de orilla húmeda — más oscura, justo donde arena toca el agua
 */
export function Beach({ palette }: { palette: ScenePalette }) {
  return (
    <group>
      {/* Franja húmeda (donde rompe la ola) */}
      <mesh position={[0, -2.08, -4]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[120, 3, 16, 2]} />
        <meshStandardMaterial
          color={palette.sandColor}
          flatShading
          roughness={0.5}
          metalness={0.3}
          emissive={palette.oceanHighlight}
          emissiveIntensity={0.1}
        />
      </mesh>
      {/* Playa principal */}
      <mesh position={[0, -2.1, 6]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[120, 22, 16, 4]} />
        <meshStandardMaterial
          color={palette.sandColor}
          flatShading
          roughness={1}
          metalness={0}
        />
      </mesh>
    </group>
  );
}
