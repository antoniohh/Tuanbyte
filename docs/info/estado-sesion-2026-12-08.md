# Estado de sesión — 2026-12-08

Sesión de rediseño completo del especial **«El entorno del programador web»** (versión **v1.7.0**), auditoría de enrutado/redirecciones para Google Search Console y actualización general de documentación del repositorio.

---

## 1. Rediseño integral de `/especiales/setup-programador-web/`

Partiendo de una revisión crítica del borrador inicial (imágenes oscuras neón ajenas a `DESIGN.md`, 13 vídeos de YouTube inventados, notas de ranking mal calculadas, enlaces muertos en etapas y texto genérico con Markdown crudo), se reconstruyó el especial por completo reflejando el **entorno real de trabajo** de Antonio:

- **Arquitectura propia sobre el sistema visual de Tuanbyte:**
  - Página dedicada [`src/pages/especiales/setup-programador-web.astro`](file:///home/antoniohh/Proyectos/Tuanbyte/src/pages/especiales/setup-programador-web.astro) reutilizando `BaseLayout`, `Header`, `Footer`, `Migas`, `Portada` y `TapeDivider`.
  - Nuevos componentes en `src/especiales/setup-programador-web/components/`:
    - `CodeBlock.astro`: bloques de comandos y configuración con botón **Copiar**.
    - `ResourceLinks.astro`: enlaces tipados (`web`, `repo`, `docs`) a fuentes oficiales.
    - `VideoSlot.astro`: enlaza el vídeo real publicado en YouTube (`A7-9jrl--GQ`) y muestra un aviso limpio *Próximamente* en los bloques pendientes.
- **Contenido real en 7 capítulos (`src/especiales/setup-programador-web/data/setup.ts`):**
  1. **Sistemas operativos:** Ubuntu, Linux Mint y Zorin OS; postura sobre macOS; Windows portable sin WSL en `C:\Dev\` (tabla de carpetas, `PATH` y `.bat` reales).
  2. **Apache, PHP y bases de datos:** Apache 2, PHP (y PPA Ondřej Surý), Composer, Symfony CLI, MySQL/MariaDB y SQLite.
  3. **La terminal:** nativas de Linux, Ghostty, Warp y Cmder.
  4. **Editor de código:** breve panorama y configuración limpia de VS Code (Linux + portable Windows, extensiones y fuentes).
  5. **PHP, JS y cinco rutas reales:** Symfony/Slim, React + Vite + Tailwind + Lucide, Angular + Bootstrap + Bootstrap Icons, **Astro** (proyectos públicos en GitHub Pages y servidor propio), **combinado React + PHP** (`Asentura`, `Hooper`, `Brody`, `AudiHOY`) y **Full-Stack JS con Express** (`Nexo` en monorepo, solo arquitectura).
  6. **Despliegue y publicación:** GitHub Pages + GitHub Actions con `cron` y `CNAME`, hostings compartidos PHP/Apache y VPS propios como Oracle Cloud Free Tier (referencia `TuanSocial`).
  7. **Inteligencia Artificial (capítulo especial):** reflexión real sobre el oficio, familias de modelos sin versiones (Gemini, Claude, OpenAI y modelos chinos), Gemini en consola, Antigravity IDE/CLI, OpenCode e IA local con `llama.cpp` en 8 GB (Gemma/Qwen) conectada a apps web locales en JS y PHP.
- **Imágenes nuevas (coherentes con la trilogía de taller):**
  - 7 fotografías cenitales nuevas sobre papel kraft (`portada.jpg`, `cap-sistemas.jpg`, `cap-servidor.jpg`, `cap-terminal.jpg`, `cap-editor.jpg`, `cap-stack.jpg`, `cap-despliegue.jpg`, `cap-ia.jpg`) y `og.png` a `1200×630`.
  - Actualizada la tarjeta y descripción en `src/pages/especiales/index.astro` y añadida la ruta a `public/sitemap.xml`.

---

## 2. Auditoría de enrutado y correcciones para Google Search Console

Se verificó la configuración de Astro (`trailingSlash: "always"`), todos los enlaces internos, el sitemap, los JSON-LD y las respuestas HTTP en producción (`200` con barra final, `301` de GitHub Pages sin barra):

- Corregida la última URL sin barra final en JSON-LD: `https://tuanbyte.es/especiales/` en `src/pages/especiales/index.astro`.
- Bloqueada la ruta puente `/oauth` en `public/robots.txt` (`Disallow: /oauth`).
- Protegido `src/pages/oauth.astro` para redirigir a `https://localhost:8000/api/oauth/callback` únicamente si llegan parámetros reales de OAuth (`code`, `error` o `state`).

---

## 3. Documentación y release v1.7.0

- Actualizados `package.json` y `package-lock.json` a `1.7.0`.
- Añadida entrada `[1.7.0]` en `CHANGELOG.md`.
- Creado `AGENTS.md` con guías operativas, reglas de diseño y checklist SEO.
- Actualizados `README.md` y `docs/plans/proximo-especial-programador-web.md`.
- Commit realizado sin crear tag (pendiente de etiquetar cuando el usuario lo indique).
