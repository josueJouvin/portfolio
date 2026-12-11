"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
  className?: string;
}

/** Wrapper animado para cada sección del portfolio. */
export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
}: SectionProps) {
  return (
    <section id={id} className={cn("relative py-28 scroll-mt-20", className)}>
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-sunset-orange mb-3">
            {eyebrow}
          </p>
          <h2 className="font-sans text-4xl sm:text-5xl font-bold tracking-tight max-w-3xl">
            {title}
          </h2>
          {description && (
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground leading-relaxed">
              {description}
            </p>
          )}
        </motion.div>

        {children}
      </div>
    </section>
  );
}
