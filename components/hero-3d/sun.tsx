"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { ScenePalette } from "./palette";

/**
 * Sol poniente: un Sprite con textura radial gradient generada en canvas.
 * Sprite = siempre mira a la cámara (billboard) sin código extra.
 * Textura canvas = gradient perfectamente suave sin anillos ni polígonos.
 */
export function Sun({ palette }: { palette: ScenePalette }) {
  const spriteRef = useRef<THREE.Sprite>(null);

  const texture = useMemo(() => {
    const size = 256;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d")!;

    // Convertir hex a rgba
    const hexToRgb = (hex: string) => {
      const m = hex.replace("#", "");
      return {
        r: parseInt(m.substring(0, 2), 16),
        g: parseInt(m.substring(2, 4), 16),
        b: parseInt(m.substring(4, 6), 16),
      };
    };
    const core = hexToRgb(palette.sunEmissive);
    const halo = hexToRgb(palette.sunColor);

    const g = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2,
    );
    g.addColorStop(0, `rgba(255, 255, 255, 1)`);
    g.addColorStop(0.08, `rgba(${core.r}, ${core.g}, ${core.b}, 1)`);
    g.addColorStop(0.3, `rgba(${halo.r}, ${halo.g}, ${halo.b}, 0.7)`);
    g.addColorStop(0.65, `rgba(${halo.r}, ${halo.g}, ${halo.b}, 0.2)`);
    g.addColorStop(1, `rgba(${halo.r}, ${halo.g}, ${halo.b}, 0)`);

    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [palette.sunColor, palette.sunEmissive]);

  useFrame(({ clock }) => {
    if (!spriteRef.current) return;
    const pulse = 1 + Math.sin(clock.elapsedTime * 1.2) * 0.03;
    spriteRef.current.scale.set(30 * pulse, 30 * pulse, 1);
  });

  return (
    <sprite ref={spriteRef} position={[-7, 1.5, -26]}>
      <spriteMaterial
        map={texture}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </sprite>
  );
}
