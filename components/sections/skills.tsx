"use client";

import { motion } from "framer-motion";
import { Section } from "./section";

type SkillGroup = {
  title: string;
  items: string[];
};

const GROUPS: SkillGroup[] = [
  {
    title: "Frontend",
    items: [
      "TypeScript",
      "React",
      "Next.js (App Router, Server Components)",
      "React Hook Form",
      "Zod",
      "TanStack Query",
      "TanStack Table",
      "Redux Toolkit",
      "Zustand",
      "Tailwind CSS",
      "Shadcn UI",
      "Framer Motion",
      "Storybook",
    ],
  },
  {
    title: "Backend",
    items: [
      "Node.js",
      "NestJS",
      "TypeORM",
      "MySQL",
      "FastAPI",
      "Python 3.12",
      "SQLAlchemy",
      "PostgreSQL",
      "Polars",
      "Ruby on Rails",
      "REST APIs",
      "Alembic",
      "class-validator",
    ],
  },
  {
    title: "Mobile",
    items: ["React Native", "Expo", "React Navigation"],
  },
  {
    title: "DevOps y calidad",
    items: [
      "Docker",
      "Nginx",
      "GitHub Actions (CI/CD, auto-rollback)",
      "Vitest",
      "Testing Library",
      "RSpec",
      "Pytest",
      "Ruff",
      "Orval CLI (OpenAPI → TS)",
    ],
  },
  {
    title: "Integraciones",
    items: [
      "Zoho (CRM, Sign, WorkDrive)",
      "Auth0",
      "Mixpanel",
      "Moody's RMS",
      "Metabase",
      "Freshdesk",
    ],
  },
];

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Stack"
      title="Las herramientas con las que construyo."
      description="Lo que uso en producción hoy. Los nombres son el inventario; la profundidad la pruebo en entrevista o con el código."
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {GROUPS.map((group, i) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="relative rounded-2xl border border-border bg-muted/30 backdrop-blur p-6 hover:border-sunset-orange/40 transition-colors"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="size-2 rounded-full bg-sunset-orange" />
              <h3 className="font-sans text-lg font-bold">{group.title}</h3>
            </div>
            <ul className="flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center rounded-full border border-border/70 bg-background/40 px-2.5 py-1 text-xs font-mono text-foreground/80"
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
