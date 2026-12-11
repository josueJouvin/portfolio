"use client";

import { motion } from "framer-motion";
import { Mail, ArrowUpRight, Copy, Check } from "lucide-react";
import { useState } from "react";
import { Section } from "./section";
import { cn } from "@/lib/utils";

const EMAIL = "josuejouvin27@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/josuejouvin/";
const GITHUB = "https://github.com/josueJouvin";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback silencioso: el botón de abrir correo ya sirve
    }
  };

  return (
    <Section
      id="contacto"
      eyebrow="Contacto"
      title="¿Trabajamos juntos?"
      description="Estoy abierto a roles Full Stack remotos (LATAM / EE. UU.) y a proyectos freelance. Normalmente respondo en menos de 24h."
    >
      <div className="grid gap-6 md:grid-cols-5 items-stretch">
        {/* Columna principal — CTA de email */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="md:col-span-3 relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-sunset-orange/10 via-barca-grana/10 to-sunset-violet/10 p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="size-10 rounded-full bg-sunset-orange/20 flex items-center justify-center">
              <Mail className="size-5 text-sunset-orange" />
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Correo
              </p>
              <p className="font-mono text-base text-foreground">{EMAIL}</p>
            </div>
          </div>

          <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
            La forma más rápida de contactarme. Cuéntame qué estás construyendo
            y qué rol tendría yo. Si es una oferta, incluye stack, modalidad
            (remoto/híbrido) y país — ayuda a responder más rápido.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${EMAIL}?subject=Hola%20Josue%20—%20propuesta`}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity"
            >
              Enviar correo <ArrowUpRight className="size-4" />
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className={cn(
                "inline-flex h-11 items-center gap-2 rounded-full border border-border bg-background/60 backdrop-blur px-6 text-sm font-medium hover:bg-muted transition-colors",
                copied && "border-sunset-orange/60 text-sunset-orange",
              )}
            >
              {copied ? (
                <>
                  <Check className="size-4" /> Copiado
                </>
              ) : (
                <>
                  <Copy className="size-4" /> Copiar correo
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Columna secundaria — otros canales */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="md:col-span-2 flex flex-col gap-3"
        >
          <ContactLink
            label="LinkedIn"
            handle="linkedin.com/in/josuejouvin"
            href={LINKEDIN}
            icon={<LinkedInIcon />}
          />
          <ContactLink
            label="GitHub"
            handle="github.com/josueJouvin"
            href={GITHUB}
            icon={<GitHubIcon />}
          />
          <div className="mt-auto p-4 rounded-2xl border border-border bg-muted/30">
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-2">
              Zona horaria
            </p>
            <p className="text-sm text-foreground">
              America/Guayaquil · UTC−5 (sin horario de verano)
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Solapo horario con casi toda LATAM y el este de EE. UU.
            </p>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

function ContactLink({
  label,
  handle,
  href,
  icon,
}: {
  label: string;
  handle: string;
  href: string;
  icon: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-4 p-4 rounded-2xl border border-border bg-muted/30 hover:border-sunset-orange/50 hover:bg-muted/60 transition-colors"
    >
      <div className="size-10 rounded-full bg-background/60 border border-border flex items-center justify-center text-foreground/80 group-hover:text-sunset-orange transition-colors">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
          {label}
        </p>
        <p className="font-mono text-sm text-foreground truncate">{handle}</p>
      </div>
      <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-sunset-orange transition-colors shrink-0" />
    </a>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.59 0 4.26 2.36 4.26 5.44v6.3zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.8 0 0 .77 0 1.72v20.56C0 23.23.8 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden>
      <path d="M12 .5C5.73.5.75 5.48.75 11.75c0 4.96 3.22 9.17 7.69 10.66.56.1.77-.24.77-.54v-2.06c-3.13.68-3.79-1.34-3.79-1.34-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.71 2.62 1.22 3.26.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.57 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.09 1.16.9-.25 1.86-.37 2.82-.38.96.01 1.92.13 2.82.38 2.15-1.46 3.09-1.16 3.09-1.16.61 1.53.23 2.67.11 2.95.72.79 1.16 1.8 1.16 3.03 0 4.33-2.64 5.29-5.15 5.56.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.78.54 4.47-1.49 7.68-5.7 7.68-10.66C23.25 5.48 18.27.5 12 .5z" />
    </svg>
  );
}
