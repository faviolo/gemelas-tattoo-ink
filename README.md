# Gemelas Tattoo Ink — Web (demo)

Sitio web de presentación para **Gemelas Tattoo Ink** — estudio de tatuajes y piercings
(especialistas en cover up y realismo a color).

## Contenido
- **Hero** con imagen de marca a pantalla completa.
- **Las Gemelas**, **Portafolio** (galería), **Antes / Después** (comparador de cover up),
  **Servicios** y **Reservas** (formulario visual que abre WhatsApp con los datos).
- Un solo `index.html` autocontenido (CSS inline + JS vanilla), animaciones con GSAP.

## Wok Fit — recetario fitness (`recetas-fitness/`)
App aparte, en la misma línea técnica (un solo HTML autocontenido, sin dependencias):
recetas fitness de comida que normalmente se pide fuera (china, japonesa, tailandesa,
coreana, india, mexicana y vietnamita).

- 24 recetas con macros por ración y comparativa de calorías frente al take away.
- **Sin cerdo y sin picante**: ninguna receta lleva carne de cerdo, chile, guindilla ni
  pastas picantes (gochujang, doubanjiang, chipotle, pasta de curry).
- Filtros por cocina, objetivo (definición / volumen / mantenimiento), tiempo y búsqueda
  por ingrediente; orden por proteína, calorías, tiempo o ahorro.
- Ficha con ingredientes que se reescalan según las raciones, pasos y trucos.
- Favoritos y "Mi plan" con macros totales y **lista de la compra agregada** (suma los
  ingredientes repetidos de varias recetas y se copia al portapapeles).
- Calculadora de calorías y macros (Mifflin-St Jeor) que se compara con el plan.
- Todo se guarda en `localStorage`. Se abre en `http://localhost:3000/recetas-fitness/`.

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
