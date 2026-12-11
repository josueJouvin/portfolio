"use client";

import { Float } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import * as THREE from "three";
import type { ScenePalette } from "./palette";

/**
 * Setup de escritorio sobre una duna de arena en la playa:
 *   - Duna (semi-esfera aplastada en arena)
 *   - Mesa de madera (tablón horizontal + 4 patas)
 *   - Monitor con pantalla "encendida" (código)
 *   - Controller PS descansando sobre la mesa (no flotando)
 *   - Mug de café humeando (cilindro + asa + hilo de vapor)
 *
 * Todo se agrupa en un Float suave para que la escena entera respire.
 * Interactividad: hover en el monitor y en el controller ilumina.
 */
export function BeachSetup({ palette }: { palette: ScenePalette }) {
  return (
    <Float speed={0.8} rotationIntensity={0.08} floatIntensity={0.15}>
      <group position={[6, -1.8, 1]} rotation={[0, -0.35, 0]} scale={1.3}>
        <SandDune palette={palette} />
        <Desk palette={palette} />
        <Monitor palette={palette} />
        <DeskController palette={palette} />
        <CoffeeMug />
      </group>
    </Float>
  );
}

/* ---------- Duna de arena ---------- */
function SandDune({ palette }: { palette: ScenePalette }) {
  // Cilindro bajo de 10 lados → se lee como mound de arena, no como huevo.
  // Top ligeramente ancho, base más ancha para dar forma orgánica.
  return (
    <group position={[0, 0, 0]}>
      {/* Mound principal */}
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[2.5, 3.2, 0.5, 12, 1]} />
        <meshStandardMaterial
          color={palette.sandColor}
          flatShading
          roughness={1}
          metalness={0}
        />
      </mesh>
      {/* Borde superior más pequeño para suavizar la transición */}
      <mesh position={[0, 0.42, 0]}>
        <cylinderGeometry args={[2.1, 2.5, 0.08, 12, 1]} />
        <meshStandardMaterial
          color={palette.sandColor}
          flatShading
          roughness={1}
          emissive={palette.sandColor}
          emissiveIntensity={0.08}
        />
      </mesh>
    </group>
  );
}

/* ---------- Mesa de madera ----------
   Dimensiones coherentes con la duna (top=0.5) para que las patas apoyen bien.
   Plank top = 1.55, plank bottom = 1.45. Patas ocupan y=0.5 → 1.45. */
function Desk({ palette }: { palette: ScenePalette }) {
  const wood = palette.palmTrunk;
  const topY = 1.5; // centro del plank
  const topSize: [number, number, number] = [3.4, 0.1, 1.8];
  const legY = 0.975; // centro de la pata
  const legSize: [number, number, number] = [0.14, 0.95, 0.14];
  const legOffsets: [number, number][] = [
    [-1.5, -0.75],
    [1.5, -0.75],
    [-1.5, 0.75],
    [1.5, 0.75],
  ];
  return (
    <group>
      {/* Tablón */}
      <mesh position={[0, topY, 0]}>
        <boxGeometry args={topSize} />
        <meshStandardMaterial
          color={wood}
          flatShading
          roughness={0.75}
          metalness={0}
        />
      </mesh>
      {/* Patas */}
      {legOffsets.map(([x, z], i) => (
        <mesh key={i} position={[x, legY, z]}>
          <boxGeometry args={legSize} />
          <meshStandardMaterial
            color={wood}
            flatShading
            roughness={0.85}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- Monitor (sobre la mesa) ---------- */
function Monitor({ palette }: { palette: ScenePalette }) {
  const [hover, setHover] = useState(false);
  const [clicked, setClicked] = useState(0);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const target = clicked > 0 ? 1.04 : 1;
    const current = groupRef.current.scale.x;
    groupRef.current.scale.setScalar(
      current + (target - current) * Math.min(delta * 8, 1),
    );
    if (clicked > 0) setClicked((c) => Math.max(0, c - delta * 3));
  });

  const intensity = palette.monitorScreenEmissiveIntensity * (hover ? 1.8 : 1);

  return (
    <group
      ref={groupRef}
      // Plank top = 1.55, base del monitor (-0.55 - 0.03 = -0.58 relativo).
      // Para que base apoye en plank: Y = 1.55 + 0.58 = 2.13
      position={[-0.3, 2.13, 0]}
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
      {/* Carcasa pantalla */}
      <mesh position={[0, 0.7, 0]}>
        <boxGeometry args={[2.6, 1.6, 0.14]} />
        <meshStandardMaterial
          color={palette.monitorBody}
          flatShading
          roughness={0.5}
          metalness={0.4}
        />
      </mesh>
      {/* Panel pantalla */}
      <mesh position={[0, 0.7, 0.08]}>
        <planeGeometry args={[2.35, 1.35]} />
        <meshStandardMaterial
          color={palette.monitorScreen}
          emissive={palette.monitorScreen}
          emissiveIntensity={intensity}
          toneMapped={false}
        />
      </mesh>
      {/* Líneas tipo código */}
      <group position={[0, 0.7, 0.085]}>
        {[
          { y: 0.45, w: 1.3 },
          { y: 0.28, w: 1.7 },
          { y: 0.11, w: 0.9 },
          { y: -0.06, w: 1.55 },
          { y: -0.23, w: 1.35 },
          { y: -0.4, w: 1 },
        ].map((line, i) => (
          <mesh key={i} position={[-1.05 + line.w / 2, line.y, 0]}>
            <planeGeometry args={[line.w, 0.06]} />
            <meshBasicMaterial color="#0a0a14" transparent opacity={0.55} />
          </mesh>
        ))}
      </group>
      {/* Pie del monitor */}
      <mesh position={[0, -0.25, 0]}>
        <boxGeometry args={[0.4, 0.5, 0.4]} />
        <meshStandardMaterial
          color={palette.monitorBody}
          flatShading
          roughness={0.6}
          metalness={0.3}
        />
      </mesh>
      {/* Base del pie */}
      <mesh position={[0, -0.55, 0]}>
        <boxGeometry args={[1, 0.06, 0.65]} />
        <meshStandardMaterial
          color={palette.monitorBody}
          flatShading
          roughness={0.6}
        />
      </mesh>
    </group>
  );
}

/* ---------- Controller (sobre la mesa) ---------- */
function DeskController({ palette }: { palette: ScenePalette }) {
  const [hover, setHover] = useState(false);
  const [pulse, setPulse] = useState(0);

  useFrame((_, delta) => {
    if (pulse > 0) setPulse((p) => Math.max(0, p - delta * 2));
  });

  const buttonIntensity = hover ? 1.4 + pulse : 0.6;

  const buttons: { pos: [number, number, number]; color: string }[] = [
    { pos: [0.4, 0.07, 0.1], color: "#ff6b9e" },
    { pos: [0.28, 0.07, 0.22], color: "#6ec5e0" },
    { pos: [0.52, 0.07, 0.22], color: "#ffed02" },
    { pos: [0.4, 0.07, 0.34], color: "#a5d8e8" },
  ];

  return (
    <group
      // Controller apoya sobre el plank (y=1.55). Centro del body a +0.06 arriba.
      position={[1.3, 1.62, 0.4]}
      rotation={[0, 0.4, 0]}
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
        <boxGeometry args={[0.95, 0.12, 0.5]} />
        <meshStandardMaterial
          color={palette.controllerBody}
          flatShading
          roughness={0.5}
          metalness={0.3}
        />
      </mesh>
      {/* Grips */}
      <mesh position={[-0.55, -0.03, 0]} scale={[1, 0.6, 1.1]}>
        <sphereGeometry args={[0.2, 12, 12]} />
        <meshStandardMaterial
          color={palette.controllerBody}
          flatShading
          roughness={0.5}
        />
      </mesh>
      <mesh position={[0.55, -0.03, 0]} scale={[1, 0.6, 1.1]}>
        <sphereGeometry args={[0.2, 12, 12]} />
        <meshStandardMaterial
          color={palette.controllerBody}
          flatShading
          roughness={0.5}
        />
      </mesh>
      {/* Joysticks */}
      <mesh position={[-0.22, 0.08, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.07, 0.07, 0.06, 10]} />
        <meshStandardMaterial color="#1a1a28" flatShading />
      </mesh>
      <mesh position={[0.22, 0.08, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.07, 0.07, 0.06, 10]} />
        <meshStandardMaterial color="#1a1a28" flatShading />
      </mesh>
      {/* D-pad */}
      <mesh position={[-0.4, 0.08, 0.22]}>
        <boxGeometry args={[0.18, 0.04, 0.05]} />
        <meshStandardMaterial
          color={palette.controllerAccent}
          emissive={palette.controllerAccent}
          emissiveIntensity={buttonIntensity * 0.6}
        />
      </mesh>
      <mesh position={[-0.4, 0.08, 0.22]}>
        <boxGeometry args={[0.05, 0.04, 0.18]} />
        <meshStandardMaterial
          color={palette.controllerAccent}
          emissive={palette.controllerAccent}
          emissiveIntensity={buttonIntensity * 0.6}
        />
      </mesh>
      {/* 4 botones */}
      {buttons.map((b, i) => (
        <mesh key={i} position={b.pos}>
          <sphereGeometry args={[0.04, 10, 10]} />
          <meshStandardMaterial
            color={b.color}
            emissive={b.color}
            emissiveIntensity={buttonIntensity}
            toneMapped={false}
          />
        </mesh>
      ))}
      {/* Lightbar superior */}
      <mesh position={[0, 0.11, -0.26]}>
        <boxGeometry args={[0.4, 0.02, 0.01]} />
        <meshStandardMaterial
          color={palette.controllerAccent}
          emissive={palette.controllerAccent}
          emissiveIntensity={0.9 + pulse}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

/* ---------- Mug de café ---------- */
function CoffeeMug() {
  const steamRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!steamRef.current) return;
    steamRef.current.position.y = 0.3 + (clock.elapsedTime % 1.5) * 0.3;
    steamRef.current.rotation.z = Math.sin(clock.elapsedTime * 2) * 0.1;
    const alpha = 1 - (clock.elapsedTime % 1.5) / 1.5;
    steamRef.current.children.forEach((c) => {
      const mesh = c as THREE.Mesh;
      const mat = mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = alpha * 0.35;
    });
  });

  return (
    // Mug apoya sobre el plank (y=1.55). Cilindro altura 0.3 → centro a +0.15.
    <group position={[-1.5, 1.7, 0.45]}>
      {/* Taza */}
      <mesh>
        <cylinderGeometry args={[0.16, 0.14, 0.3, 16]} />
        <meshStandardMaterial
          color="#f3f7fa"
          flatShading
          roughness={0.6}
        />
      </mesh>
      {/* Café interior */}
      <mesh position={[0, 0.14, 0]}>
        <cylinderGeometry args={[0.14, 0.14, 0.01, 16]} />
        <meshStandardMaterial
          color="#2a1408"
          roughness={0.3}
          metalness={0.2}
          emissive="#1a0d05"
          emissiveIntensity={0.2}
        />
      </mesh>
      {/* Asa */}
      <mesh position={[0.18, 0, 0]} rotation={[0, 0, 0]}>
        <torusGeometry args={[0.08, 0.025, 8, 16, Math.PI]} />
        <meshStandardMaterial
          color="#f3f7fa"
          flatShading
          roughness={0.6}
        />
      </mesh>
      {/* Vapor (3 esferitas que suben) */}
      <group ref={steamRef} position={[0, 0.3, 0]}>
        {[0, 0.12, 0.24].map((y, i) => (
          <mesh key={i} position={[(i % 2 === 0 ? -1 : 1) * 0.04, y, 0]}>
            <sphereGeometry args={[0.055, 8, 8]} />
            <meshBasicMaterial
              color="#ffffff"
              transparent
              opacity={0.3}
              depthWrite={false}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}
