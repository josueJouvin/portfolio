# Josue Garcés — Portfolio

Portfolio personal construido con Next.js 15, TypeScript y Tailwind. Diseñado para destacar trabajo real en producción y mostrar que estoy abierto a ofertas y freelance.

## Stack

- **Next.js 16** (App Router, Server Components)
- **React 19** · **TypeScript**
- **Tailwind CSS v4**
- **React Three Fiber** + **Drei** · hero 3D (paisaje andino + balón)
- **Framer Motion** · animaciones DOM
- **Lenis** · smooth scroll
- **next-themes** · dark/light toggle
- **lucide-react** · iconos

## Scripts

```bash
pnpm dev       # servidor de desarrollo
pnpm build     # build de producción
pnpm start     # servidor de producción
pnpm lint      # eslint
```

## Estructura

```
app/
  layout.tsx         # layout raíz con ThemeProvider y SmoothScroll
  page.tsx           # home page con todas las secciones
  globals.css        # tokens de diseño (Ecuador sunset + Barça)
components/
  hero.tsx           # hero principal (Fase 2: Canvas 3D)
  nav.tsx            # navegación sticky con toggle de tema
  footer.tsx         # footer
  smooth-scroll.tsx  # wrapper Lenis
  theme-provider.tsx # wrapper next-themes
  theme-toggle.tsx   # botón dark/light
  section-placeholder.tsx # plantilla de sección animada
lib/
  utils.ts           # cn helper (clsx + tailwind-merge)
```

## Fases de construcción

- [x] **Fase 1 — Setup.** Scaffold Next.js 15, deps, estructura, hero placeholder, secciones vacías.
- [ ] **Fase 2 — Hero 3D.** React Three Fiber: cordillera andina low-poly, balón Barça flotando, parallax con mouse, fallback móvil.
- [ ] **Fase 3 — Contenido.** 4 case studies, bio, skills, timeline, contacto.
- [ ] **Fase 4 — SEO.** sitemap, robots, OG images dinámicas, JSON-LD.
- [ ] **Fase 5 — Deploy.** Vercel + dominio custom + analytics.

## Deploy

Vercel (recomendado):

```bash
vercel --prod
```
