# Orbecore — Sitio Web en Astro

Sitio multipágina minimalista de **Orbecore** migrado desde HTML estático a **Astro** + **Tailwind CSS v4**, optimizado para rendimiento, SEO técnico, GEO y despliegue estático en **Cloudflare Workers (Static Assets)** o GitHub Pages.

## Stack

- **Astro 6** (`output: 'static'`, `trailingSlash: 'always'`)
- **Tailwind CSS v4** vía `@tailwindcss/vite`
- **Fuentes autohospedadas:** `@fontsource-variable/inter` y `@fontsource-variable/space-grotesk`
- **Content Collections:** `src/content/portfolio/` y `src/content/blog/` con validación Zod
- **SEO / GEO:** `@astrojs/sitemap`, `SEO.astro`, JSON-LD (`ProfessionalService`, `BreadcrumbList`, `Service`, `FAQPage`, `Article`, `CreativeWork`), `robots.txt`, `llms.txt`

## Comandos

```bash
npm install      # Instalar dependencias
npm run dev      # Servidor local de desarrollo
npm run check    # Verificación de tipos y Astro
npm run build    # Build estático en ./dist
npm run preview  # Vista previa del build generado
```

## Despliegue en Cloudflare

El proyecto incluye `wrangler.jsonc`, `public/_headers` y `public/_redirects`:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Output directory: `./dist`

## Pendientes

Revisa [TODO.md](./TODO.md) para completar dominio definitivo, permisos escritos de logos, capturas de portafolio y validación comercial.
