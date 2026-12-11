"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  // `mounted` difiere la lectura del tema hasta después de la hidratación.
  // Es el patrón recomendado por next-themes para evitar mismatch SSR/CSR.
  // Suprimimos la regla set-state-in-effect: es un one-shot, no una suscripción.
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        aria-hidden
        className={cn(
          "size-9 rounded-full border border-border bg-muted/40",
          className,
        )}
      />
    );
  }

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "size-9 inline-flex items-center justify-center rounded-full border border-border bg-background/60 backdrop-blur hover:bg-muted transition-colors",
        className,
      )}
    >
      {isDark ? (
        <Sun className="size-4 text-sunset-orange" />
      ) : (
        <Moon className="size-4 text-mountain" />
      )}
    </button>
  );
}
