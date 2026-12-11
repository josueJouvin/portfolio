"use client";

import { motion } from "framer-motion";
import { Section } from "./section";

type Job = {
  company: string;
  companyMeta?: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
};

const JOBS: Job[] = [
  {
    company: "London Underwriters",
    companyMeta: "Contratado a través de Asiste360",
    role: "Full Stack Developer",
    period: "Ene. 2026 - Actualidad",
    location: "Remoto · Guayaquil 🇪🇨",
    bullets: [
      "Responsable técnico del flujo de General Liability — la LOB con mayor volumen de cotizaciones de la plataforma — después de refactorizarlo desde JavaScript legacy a TypeScript modular con Zod, React Hook Form y TanStack Query.",
      "Desarrollo end-to-end de la línea de negocio Flood (frontend y backend), integrando 4 aseguradoras con sus APIs de cotización, actualización, bind, firma electrónica y generación de PDFs.",
      "Optimicé el tiempo de cotización en GL con lazy loading por LOB, debounce y serialización de requests por carrier, caché con React Query y prefetch de datos.",
      "Construí backend NestJS con patrón servicio-por-aseguradora, reintentos, traducción de errores y módulo de enriquecimiento de propiedad con Moody's RMS.",
      "Diseñé en solitario un backend de analítica en Python (FastAPI + PostgreSQL + Polars) con CI/CD en GitHub Actions con auto-rollback.",
    ],
  },
  {
    company: "Plataforma Crowdsourced de Ciberseguridad",
    role: "Full Stack Developer",
    period: "Feb. 2025 - Oct. 2025",
    location: "Remoto",
    bullets: [
      "Participé en la migración de un monolito Ruby on Rails a una arquitectura desacoplada frontend/backend, desarrollando componentes reutilizables y optimizando performance de carga.",
      "Desarrollé un sistema de perfiles de hackers con visibilidad pública/privada, métricas, historial de reportes de vulnerabilidades e insignias; integré autenticación OAuth con GitHub y Stack Overflow.",
      "Construí la integración frontend con Freshdesk para soporte en tiempo real y un error boundary personalizado que redujo incidentes.",
      "Mejoré la seguridad de tipos con TypeScript autogenerado desde OpenAPI (Orval CLI); tests en RSpec y Vitest.",
      "Participé en pipelines de CI con GitHub Actions y revisiones de código en entorno Agile.",
    ],
  },
];

export function Experience() {
  return (
    <Section
      id="experiencia"
      eyebrow="Experiencia"
      title="Dónde he construido producto."
    >
      <div className="relative">
        {/* Línea vertical de timeline */}
        <div className="absolute left-4 md:left-5 top-2 bottom-2 w-px bg-gradient-to-b from-sunset-orange/60 via-border to-transparent" />

        <div className="space-y-12">
          {JOBS.map((job, i) => (
            <motion.div
              key={job.company}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative pl-14 md:pl-16"
            >
              {/* Dot en la línea */}
              <div className="absolute left-0 top-1 size-9 md:size-10 rounded-full border-2 border-sunset-orange bg-background flex items-center justify-center">
                <div className="size-3 rounded-full bg-sunset-orange" />
              </div>

              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                <h3 className="font-sans text-xl font-bold">{job.company}</h3>
                <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  {job.period}
                </span>
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground mb-4">
                <span className="text-sunset-orange font-medium">
                  {job.role}
                </span>
                <span>· {job.location}</span>
                {job.companyMeta && <span>· {job.companyMeta}</span>}
              </div>
              <ul className="space-y-2 text-sm text-foreground/80">
                {job.bullets.map((b, bi) => (
                  <li key={bi} className="flex gap-3 leading-relaxed">
                    <span className="text-sunset-orange shrink-0 mt-1.5">·</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
