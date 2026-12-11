"use client";

import { motion } from "framer-motion";
import { Section } from "./section";

export function About() {
  return (
    <Section
      id="sobre-mi"
      eyebrow="Sobre mí"
      title="Ingeniería de producto con enfoque en frontend."
    >
      <div className="grid md:grid-cols-5 gap-10 items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="md:col-span-3 space-y-5 text-foreground/85 text-lg leading-relaxed"
        >
          <p>
            Soy desarrollador <strong className="text-foreground">Full Stack</strong> con dos años de experiencia construyendo productos en producción con <strong className="text-foreground">Next.js, NestJS y TypeScript</strong>. Hoy soy responsable técnico de dos líneas de negocio de <strong className="text-foreground">LU-RATER</strong>, un portal de cotización de seguros comerciales usado por agencias de EE. UU.
          </p>
          <p>
            Vengo de migrar un monolito Ruby on Rails a una arquitectura desacoplada en una plataforma de ciberseguridad. Lo que me divierte: reconstruir código legacy en algo tipado, probado y mantenible; y diseñar experiencias de usuario donde el detalle se nota.
          </p>
          <p>
            Fuera del código: hincha del Barça, orgulloso ecuatoriano desde Guayaquil, y curioso por los videojuegos tanto como por los últimos frameworks.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="md:col-span-2 space-y-3"
        >
          <FactRow label="Base" value="Guayaquil, Ecuador 🇪🇨" />
          <FactRow label="Rol actual" value="Full Stack Dev @ London Underwriters" />
          <FactRow label="Experiencia" value="2 años en producción" />
          <FactRow label="Idiomas" value="Español (nativo) · Inglés (A2)" />
          <FactRow label="Disponibilidad" value="Full-time remoto · Freelance" />
        </motion.div>
      </div>
    </Section>
  );
}

function FactRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-4 py-3 border-b border-border/50">
      <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground w-24 shrink-0 pt-1">
        {label}
      </div>
      <div className="text-foreground font-medium">{value}</div>
    </div>
  );
}
