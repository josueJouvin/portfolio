"use client";

import { useEffect, useState } from "react";

/**
 * Detecta móviles / preferencia reduced-motion.
 * Default `false` (= renderiza el Canvas) para asumir desktop; el efecto
 * sube a `true` solo si matchMedia detecta móvil o reduce-motion.
 *
 * Nota: esto puede causar un render extra del Canvas en móvil antes de
 * cambiar al fallback. Es preferible al caso contrario (Canvas nunca
 * monta en desktop si setState del useEffect no dispara a tiempo).
 */
export function useShouldReduceGraphics(breakpoint = 768) {
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const mqSize = window.matchMedia(`(max-width: ${breakpoint}px)`);
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      const should = mqSize.matches || mqMotion.matches;
      setReduce(should);
    };
    update();

    mqSize.addEventListener("change", update);
    mqMotion.addEventListener("change", update);
    return () => {
      mqSize.removeEventListener("change", update);
      mqMotion.removeEventListener("change", update);
    };
  }, [breakpoint]);

  return reduce;
}
