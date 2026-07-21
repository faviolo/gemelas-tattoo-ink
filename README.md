# Gemelas Tattoo Ink — Web (demo)

Sitio web de presentación para **Gemelas Tattoo Ink** — estudio de tatuajes y piercings
(especialistas en cover up y realismo a color).

## Contenido
- **Hero** con imagen de marca a pantalla completa.
- **Las Gemelas**, **Portafolio** (galería), **Antes / Después** (comparador de cover up),
  **Servicios** y **Reservas** (formulario visual que abre WhatsApp con los datos).
- Un solo `index.html` autocontenido (CSS inline + JS vanilla), animaciones con GSAP.

## Desarrollo local
```bash
npm install        # solo para el tooling de capturas (puppeteer)
node serve.mjs     # sirve en http://localhost:3000
```

## Deploy
Sitio estático: se despliega tal cual (`index.html` + `assets/`). En Vercel se publica
como proyecto estático (ver `.vercelignore`).

## Créditos
Diseño y desarrollo asistido con Claude Code.
