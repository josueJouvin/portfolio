"use client";

import { Canvas } from "@react-three/fiber";
import { useTheme } from "next-themes";
import { Suspense, useMemo } from "react";
import * as THREE from "three";
import { CameraRig } from "./camera-rig";
import { Beach, Ocean } from "./ocean";
import { Sun } from "./sun";
import { BeachSetup } from "./beach-setup";
import { scenePalette } from "./palette";

/**
 * Hero 3D: setup de escritorio sobre una duna de arena frente al mar
 * al atardecer ecuatoriano (o al mediodía en light mode).
 */
export default function HeroScene() {
  const { resolvedTheme } = useTheme();
  const palette = useMemo(
    () => scenePalette[resolvedTheme === "light" ? "light" : "dark"],
    [resolvedTheme],
  );

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 2, 12], fov: 55, near: 0.1, far: 100 }}
      gl={{
        antialias: true,
        alpha: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.15,
      }}
    >
      <fog
        attach="fog"
        args={[palette.fogColor, palette.fogNear, palette.fogFar]}
      />

      <ambientLight
        intensity={palette.ambientIntensity}
        color={palette.ambientColor}
      />
      <directionalLight
        position={[-6, 4, -10]}
        intensity={palette.sunIntensity}
        color={palette.sunColor}
      />
      <directionalLight
        position={[8, 3, 4]}
        intensity={palette.fillIntensity}
        color={palette.fillColor}
      />
      {/* Punto frontal cálido para que el setup no quede en silueta */}
      <pointLight
        position={[4, 4, 6]}
        intensity={1.4}
        color="#ffcfa8"
        distance={20}
        decay={1.5}
      />

      <Suspense fallback={null}>
        <Sun palette={palette} />
        <Ocean palette={palette} />
        <Beach palette={palette} />
        <BeachSetup palette={palette} />
      </Suspense>

      <CameraRig />
    </Canvas>
  );
}
