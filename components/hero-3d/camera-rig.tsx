"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

/**
 * Parallax de cámara: sigue suavemente la posición del mouse.
 * Si el usuario prefiere reducir movimiento, no hace nada.
 */
export function CameraRig({
  strength = 0.4,
  lerpSpeed = 0.05,
}: {
  strength?: number;
  lerpSpeed?: number;
}) {
  const { camera, pointer } = useThree();
  const target = useRef(new THREE.Vector3(0, 2, 12));
  const prefersReducedMotion = useRef(
    typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useFrame(() => {
    if (prefersReducedMotion.current) return;
    target.current.x = pointer.x * strength * 2;
    target.current.y = 2 + pointer.y * strength;

    camera.position.lerp(target.current, lerpSpeed);
    camera.lookAt(0, 1, -10);
  });

  return null;
}
