# AGENTS.md — El taller de Tuanbyte

Guía operativa para cualquier agente o desarrollador que trabaje en este repositorio (`tuanbyte.es`).

## 1. Stack y comandos

- **Framework:** Astro 5 (salida estática `dist/`), Tailwind CSS 4 (`@tailwindcss/vite`), TypeScript.
- **Despliegue:** GitHub Pages vía `.github/workflows/deploy.yml` (en cada `push` a `main` y cron diario `36 0 * * *` UTC).
- **Node:** `>= 22`.

```bash
npm install        # instalar dependencias
npm run dev        # servidor local (http://localhost:4321)
npm run build      # compila en dist/ (con fallback local si YouTube no responde)
npm run preview    # previsualiza dist/ en local
```

## 2. Verdad de producto y registro lingüístico (`PRODUCT.md`)

- **Idioma:** español de España (peninsular). Segunda persona del singular (*tú*), léxico natural (*ordenador*, *móvil*, *vídeos*, *arrancar*, *tecleo*), sin clichés grandilocuentes ni giros de doblaje.
- **Honestidad estricta:** nunca inventar métricas, precios ficticios ni IDs de vídeos de YouTube inexistentes. Si un tema aún no tiene vídeo publicado en el canal, indicarlo explícitamente como *Próximamente*.
- **Privacidad:** cuando se mencionen proyectos privados del autor (como `Asentura`, `Hooper`, `Brody`, `AudiHOY`, `Nexo`), hablar únicamente de arquitectura general sin exponer datos personales, credenciales, rutas privadas ni información confidencial.

## 3. Sistema de diseño (`DESIGN.md`)

- **Dirección:** *El catálogo de la ferretería de barrio, 1994* (tokens en `src/styles/global.css` bajo `@theme`).
- **Paleta cerrada:** `paper` (`#f2ead8`), `paper-2` (`#e9dfc8`), `paper-3` (`#ddd0b2`), `ink` (`#20211c`), `ink-soft` (`#5d574a`), `ink-line` (`#b4a98f`), `minium` (`#c22f1d`), `minium-dark` (`#932208`), `strike` (`#e9b611`), `marca-rojo` (`#cf3b3b`, reservado al colofón del footer).
- **Reglas clave:**
  - Sin esquinas redondeadas ni sombras difuminadas (`blur > 0`); la profundidad se logra con `.canto` y bordes de `2px solid var(--color-ink)`.
  - Separar secciones mayores con `TapeDivider.astro` alternando `bg-paper` / `bg-paper-2`.
  - Tipografías: `Barlow Condensed` (`font-display`, titulares en mayúsculas), `Barlow` (`font-sans`, cuerpo; `font-brand` 900 solo en el wordmark), `Caveat` (`font-marker`, notas manuscritas) e `IBM Plex Mono` (`font-mono`, datos, metadatos y código).
  - Imágenes de especiales: fotografía cenital/knolling cálida sobre papel kraft o recortes limpios; nunca tarjetas sintéticas oscuras neón ni texto generado ilegible.
  - Dimensiones OG: `og.png` a **`1200×630`** (acorde con `BaseLayout.astro`).

## 4. Enrutado, SEO y Google Search Console

- **Barra final obligatoria (`trailingSlash: "always"` en `astro.config.mjs`):**
  - Toda URL interna (`href`), canónica (`<link rel="canonical">`), `og:url`, entrada de `public/sitemap.xml` y propiedad `url`/`@id`/`item` en JSON-LD **debe terminar en `/`** (excepto archivos como `.png`, `.xml`, `.txt`).
  - Tras cada build, verificar que ninguna URL de página en `dist/` se quede sin `/` final (GitHub Pages respondería `301` y generaría avisos de redirección en GSC).
- **Páginas no indexables:** `/oauth/` es una página puente local (TikTok/TuanSocial). Debe mantener `noindex, nofollow`, figurar en `public/robots.txt` (`Disallow: /oauth`) y solo ejecutar redirección a `localhost` cuando llegan parámetros reales de OAuth (`code`, `error`, `state`).
- **Consent Mode v2:** no romper la secuencia `consent default` (por región EEE/UK/CH) → `consent update` → `gtag('config', ...)` en `src/layouts/BaseLayout.astro` ni el aviso en `src/components/Cookies.astro`.

## 5. Arquitectura de Especiales

- **Comparativos (motos, SUVs, trilogía de taller):** usan `src/especiales/shared/Reportaje.astro` + datos tipados en `src/especiales/<slug>/data/`. Si se usa ranking ponderado, comprobar matemáticamente que todas las notas coinciden con los pesos declarados.
- **Guías técnicas (como `setup-programador-web`):** pueden usar composición propia reutilizando `BaseLayout`, `Header`, `Footer`, `Migas`, `Portada` y `TapeDivider`, con componentes dedicados (`CodeBlock.astro`, `ResourceLinks.astro`, `VideoSlot.astro`).
- Al publicar un nuevo especial:
  1. Añadir página en `src/pages/especiales/<slug>.astro` con `jsonLd` (`Article` + `BreadcrumbList`).
  2. Registrar la tarjeta en `src/pages/especiales/index.astro`.
  3. Añadir la URL con barra final en `public/sitemap.xml`.
  4. Incluir `public/images/especiales/<slug>/og.png` (`1200×630`).

## 6. Versionado y releases

- Versionado semántico en `package.json`, `package-lock.json` y `CHANGELOG.md`.
- Actualizar `README.md` y añadir nota de sesión en `docs/info/estado-sesion-YYYY-MM-DD.md` cuando haya cambios relevantes.
- No crear ni subir `git tag` ni hacer `git push` salvo petición explícita del usuario.
