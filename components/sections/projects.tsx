"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Lock } from "lucide-react";
import { Section } from "./section";
import { cn } from "@/lib/utils";

type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  highlights: string[];
  year: string;
  role: string;
  link?: { label: string; href: string };
  privateNote?: string;
  accent: string; // tailwind gradient tokens
};

const PROJECTS: Project[] = [
  {
    slug: "lu-rater",
    name: "LU-RATER",
    tagline: "Portal de cotización multi-aseguradora para agencias de EE. UU.",
    description:
      "Lidero el desarrollo full-stack de las líneas General Liability y Flood. Refactoricé GL desde JavaScript legacy a una arquitectura TypeScript modular con Zod, React Hook Form y TanStack Query; integré 4 aseguradoras en Flood (bind, firma electrónica, PDFs).",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "NestJS",
      "TypeORM",
      "MySQL",
      "Zod",
      "React Hook Form",
      "TanStack Query",
      "Vitest",
    ],
    highlights: [
      "~5.6K líneas de código legacy retiradas en el refactor de GL",
      "8 aseguradoras migradas a la nueva arquitectura con feature flags",
      "4 aseguradoras integradas end-to-end en Flood (11+ estados de EE. UU.)",
      "Stack Zoho completo integrado: CRM, Sign y WorkDrive",
    ],
    year: "2026 - Actualidad",
    role: "Full Stack Developer",
    privateNote: "Código privado · disponible en entrevista",
    accent: "from-sunset-orange/20 to-barca-grana/10",
  },
  {
    slug: "lurater-analytics",
    name: "Lurater Analytics Backend",
    tagline: "Backend de analítica interno con cron de sync y CI/CD propio.",
    description:
      "Diseñé y construí en solitario un backend en Python (FastAPI) que sincroniza datos de MySQL, Mixpanel y Zoho CRM hacia Metabase. Implementé watermark pattern para recuperación sin pérdida de datos, circuit breaker ante fallos y pipeline de deploy con auto-rollback.",
    stack: [
      "FastAPI",
      "Python 3.12",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic",
      "Polars",
      "APScheduler",
      "Docker",
      "Nginx",
      "GitHub Actions",
      "Metabase",
    ],
    highlights: [
      "Cron horario con watermark (last_fetched) para recuperación sin pérdida",
      "Circuit breaker: detecta errores en body, no solo HTTP status",
      "Seed protection anti data-loss cuando una tabla se vacía externamente",
      "Pipeline CI/CD con auto-rollback si el servicio no arranca",
      "Widget de IA embebido en SQL Editor de Metabase (natural language → SQL)",
    ],
    year: "2026",
    role: "Solo developer (end-to-end)",
    privateNote: "Código privado · disponible en entrevista",
    accent: "from-barca-blue/20 to-sunset-violet/10",
  },
  {
    slug: "mobile-orders",
    name: "App móvil de seguimiento de pedidos",
    tagline: "iOS/Android nativa para lectura de QR y tracking en tiempo real.",
    description:
      "App multiplataforma construida como freelance. Lectura de códigos QR, entrada manual, notificaciones push en tiempo real con canales personalizados en Android y manejo completo de permisos de cámara.",
    stack: [
      "React Native",
      "Expo",
      "TypeScript",
      "Context API",
      "React Navigation",
    ],
    highlights: [
      "Lectura de QR + entrada manual unificadas en una sola UX",
      "Notificaciones push con canales personalizados en Android",
      "Arquitectura modular con hooks reutilizables y navegación híbrida",
    ],
    year: "2025",
    role: "Freelance · Mobile Developer",
    privateNote: "Proyecto privado del cliente",
    accent: "from-sunset-coral/20 to-sunset-orange/10",
  },
  {
    slug: "crowdsourced-security",
    name: "Plataforma Crowdsourced de Ciberseguridad",
    tagline:
      "Plataforma donde hackers éticos reportan vulnerabilidades y ganan insignias.",
    description:
      "Mi primer trabajo. Participé en la migración de un monolito Ruby on Rails a una arquitectura desacoplada frontend/backend, construyendo un sistema de perfiles para hackers, integraciones de soporte y el pipeline de type-safety entre API y UI.",
    stack: [
      "Ruby on Rails",
      "React",
      "TypeScript",
      "OpenAPI",
      "Orval CLI",
      "RSpec",
      "Vitest",
      "Nginx",
      "OAuth",
      "Freshdesk",
    ],
    highlights: [
      "Migración de monolito Rails a arquitectura desacoplada frontend/backend",
      "Sistema de perfiles con visibilidad público/privado, métricas, historial y badges",
      "Autenticación OAuth con GitHub y Stack Overflow",
      "Integración frontend con Freshdesk para soporte y tickets en tiempo real",
      "Error boundary personalizado con UI de respaldo que redujo incidentes",
      "TypeScript autogenerado desde OpenAPI con Orval CLI → type safety end-to-end",
      "Resolución de violaciones CSP vía configuración de Nginx",
    ],
    year: "Feb. 2025 - Oct. 2025",
    role: "Full Stack Developer",
    privateNote: "Código privado · disponible en entrevista",
    accent: "from-sunset-violet/20 to-barca-blue/10",
  },
];

export function Projects() {
  return (
    <Section
      id="proyectos"
      eyebrow="Proyectos"
      title="Trabajo que he enviado a producción."
      description="Cuatro casos de estudio — dos en London Underwriters, un freelance móvil y la plataforma de ciberseguridad donde empecé. El detalle técnico está disponible en entrevista."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} />
        ))}
      </div>
    </Section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
      className="group relative overflow-hidden rounded-2xl border border-border bg-muted/30 backdrop-blur hover:border-sunset-orange/50 transition-all duration-500 flex flex-col"
    >
      {/* Accent gradient overlay */}
      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-br opacity-40 group-hover:opacity-70 transition-opacity duration-500 pointer-events-none",
          project.accent,
        )}
      />

      <div className="relative p-8 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-2">
              {project.year} · {project.role}
            </div>
            <h3 className="font-sans text-2xl font-bold tracking-tight">
              {project.name}
            </h3>
          </div>
          {project.link ? (
            <a
              href={project.link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 size-9 inline-flex items-center justify-center rounded-full border border-border bg-background/60 hover:bg-sunset-orange hover:text-primary-foreground hover:border-sunset-orange transition-colors"
              aria-label={project.link.label}
            >
              <ArrowUpRight className="size-4" />
            </a>
          ) : (
            <div
              className="shrink-0 size-9 inline-flex items-center justify-center rounded-full border border-border bg-background/40 text-muted-foreground"
              title={project.privateNote}
            >
              <Lock className="size-3.5" />
            </div>
          )}
        </div>

        <p className="text-base font-medium text-foreground mb-3">
          {project.tagline}
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed mb-6">
          {project.description}
        </p>

        {project.highlights.length > 0 && (
          <ul className="space-y-2 mb-6 text-sm">
            {project.highlights.map((h, i) => (
              <li key={i} className="flex gap-3 text-foreground/80">
                <span className="text-sunset-orange shrink-0 mt-1">◆</span>
                <span className="leading-relaxed">{h}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto pt-4 border-t border-border/50 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center rounded-full border border-border/70 bg-background/40 px-2.5 py-0.5 text-xs font-mono text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
