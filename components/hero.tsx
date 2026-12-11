"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import dynamic from "next/dynamic";
import { Suspense, useEffect, useState } from "react";
import { HeroFallback } from "./hero-3d/fallback";
import { useShouldReduceGraphics } from "@/hooks/use-is-mobile";

// Canvas R3F lazy-loaded, sin SSR — reduce bundle inicial y evita hydration mismatch.
const HeroScene = dynamic(() => import("./hero-3d/scene"), {
  ssr: false,
  loading: () => <HeroFallback />,
});

/** Paletas CSS para el gradient de fondo según tema. */
const BG_DARK = `
  radial-gradient(ellipse 90% 60% at 30% 35%, rgba(255,122,61,0.55), transparent 60%),
  radial-gradient(ellipse 80% 55% at 70% 80%, rgba(107,63,160,0.45), transparent 60%),
  radial-gradient(ellipse 70% 50% at 10% 85%, rgba(165,0,68,0.3), transparent 60%),
  linear-gradient(180deg, #1a1030 0%, #3a1a3a 40%, #1a0f1a 100%)
`;

const BG_LIGHT = `
  radial-gradient(ellipse 90% 60% at 30% 40%, rgba(255,242,163,0.8), transparent 60%),
  radial-gradient(ellipse 80% 55% at 80% 80%, rgba(110,197,224,0.6), transparent 60%),
  linear-gradient(180deg, #d6ecff 0%, #fbe9c8 60%, #f4d6a0 100%)
`;

export function Hero() {
  const reduceGraphics = useShouldReduceGraphics();

  // Leer el tema desde data-attribute para el gradient CSS sin importar next-themes aquí
  const [bg, setBg] = useState(BG_DARK);
  useEffect(() => {
    const read = () =>
      setBg(
        document.documentElement.classList.contains("light")
          ? BG_LIGHT
          : BG_DARK,
      );
    read();
    const obs = new MutationObserver(read);
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="top"
      className="relative min-h-[100svh] w-full overflow-hidden flex items-center transition-[background] duration-500"
      style={{ background: bg }}
    >
      {/* Capa 3D (Canvas transparente) o fallback SVG en móvil */}
      <div className="absolute inset-0">
        {reduceGraphics ? (
          <HeroFallback />
        ) : (
          <Suspense fallback={<HeroFallback />}>
            <HeroScene />
          </Suspense>
        )}
      </div>

      {/* Vignette: oscurece izquierda (donde va el texto) y la base.
          En light mode es un gradient claro → transparente. */}
      <div
        aria-hidden
        className="hero-vignette absolute inset-0 pointer-events-none"
      />

      <div className="relative mx-auto max-w-6xl px-6 w-full pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl pointer-events-auto"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background/40 backdrop-blur px-3 py-1 text-xs font-mono text-muted-foreground mb-6">
            <span className="size-2 rounded-full bg-green-500 animate-pulse" />
            Disponible para ofertas y freelance
          </div>

          <h1 className="hero-text font-sans text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.05]">
            Hola, soy{" "}
            <span className="text-sunset-orange">Josue Garcés</span>.
          </h1>

          <p className="hero-text mt-6 text-lg sm:text-xl max-w-2xl leading-relaxed opacity-90">
            Desarrollador <strong>Full Stack</strong> con enfoque en frontend.
            Construyo aplicaciones web en producción con Next.js, NestJS y
            TypeScript desde Guayaquil,{" "}
            <span className="text-barca-gold font-semibold">Ecuador</span>.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#proyectos"
              className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity shadow-lg shadow-black/30"
            >
              Ver mi trabajo
            </a>
            <a
              href="#contacto"
              className="hero-outline inline-flex h-11 items-center justify-center rounded-full px-6 text-sm font-medium transition-colors"
            >
              Contáctame
            </a>
          </div>
        </motion.div>

        <motion.a
          href="#sobre-mi"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="hero-text absolute bottom-10 left-1/2 -translate-x-1/2 opacity-70 hover:opacity-100 pointer-events-auto"
          aria-label="Bajar a Sobre mí"
        >
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="inline-block"
          >
            <ArrowDown className="size-5" />
          </motion.span>
        </motion.a>
      </div>
    </section>
  );
}
