# Changelog

Todos los cambios notables de este proyecto se documentan en este archivo.

El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/)
y este proyecto se adhiere a [versionado semántico](https://semver.org/lang/es/).

## [1.7.0] — 2026-12-08

Lanzamiento del especial **«El entorno del programador web» (`/especiales/setup-programador-web/`)**, rediseñado desde cero con el flujo real de trabajo de Tuanbyte, más ajustes técnicos de SEO/Search Console y documentación operativa del repositorio.

### Añadido
- **Especial «El entorno del programador web» (`/especiales/setup-programador-web/`)**:
  - Formato de guía técnica práctica en **7 capítulos** con índice navegable (rejilla 2×3 para los capítulos 01–06 + banda destacada para el capítulo 07 de IA), bloques de consola copiables (`CodeBlock.astro`), fichas de enlaces oficiales (`ResourceLinks.astro`) y bloques de vídeo (`VideoSlot.astro`).
  - **Capítulo 01 (Sistemas operativos):** Ubuntu, Linux Mint y Zorin OS con puesta a punto real, postura sobre macOS y montaje completo del entorno portable en Windows sin WSL dentro de `C:\Dev\` (mapa de carpetas, `PATH` de usuario y scripts `.bat`).
  - **Capítulo 02 (Servidor y bases de datos):** Apache 2, PHP (y multiversión vía PPA Ondřej Surý), Composer, Symfony CLI, MySQL/MariaDB (servicio o portable bajo demanda) y SQLite.
  - **Capítulo 03 (La terminal):** terminales nativas de Ubuntu/Mint/Zorin, Ghostty, Warp y Cmder en Windows portable.
  - **Capítulo 04 (Editor de código):** repaso a otros editores populares y configuración limpia de Visual Studio Code (Linux, modo portable en Windows, extensiones útiles y fuentes Fira Code / Cascadia Code).
  - **Capítulo 05 (PHP, JS y cinco rutas reales):** Symfony y Slim en PHP; Node.js y npm con cinco rutas probadas — **React + Vite + Tailwind + Lucide**, **Angular + Bootstrap + Bootstrap Icons**, **Astro** (con los proyectos públicos `tuanbyte.es`, `luzextremadura.es`, `gasolinerasextremadura.es`, `embalses.antoniohorrillo.com`, `glucoluna.antoniohorrillo.com` y `antoniohorrillo.com`), **desarrollo combinado React + PHP** (`Asentura`, `Hooper`, `Brody`, `AudiHOY`, compilando en `public/build` desde `composer.json`) y **Full-Stack JS con Express** (`Nexo` en monorepo con `npm workspaces`).
  - **Capítulo 06 (Despliegue y publicación):** GitHub Pages + GitHub Actions con `cron` y `public/CNAME`, hostings compartidos clásicos (Apache + PHP) y servidores VPS propios como Oracle Cloud Free Tier (con referencia a `TuanSocial`).
  - **Capítulo 07 (Inteligencia Artificial):** capítulo propio con banda destacada en tinta sobre cómo cambia el oficio, familias de modelos sin casarnos con versiones (Gemini, Claude, OpenAI y modelos chinos como Qwen/DeepSeek), Gemini en consola, Antigravity IDE/CLI, OpenCode e IA local con `llama.cpp` en gráfica de 8 GB (Gemma/Qwen) conectada por HTTP a apps web locales en JS y PHP.
  - Enlace al vídeo real publicado en el canal (`A7-9jrl--GQ`) y estado limpio *Próximamente* para los vídeos pendientes.
  - **Fotografía editorial coherente con el catálogo:** 7 fotos cenitales sobre papel kraft (`portada.jpg`, `cap-sistemas.jpg`, `cap-servidor.jpg`, `cap-terminal.jpg`, `cap-editor.jpg`, `cap-stack.jpg`, `cap-despliegue.jpg`, `cap-ia.jpg`) y `og.png` a `1200×630`.
- **Documentación del repositorio:** creado [`AGENTS.md`](AGENTS.md) con guías operativas y reglas de diseño/SEO, actualizado [`README.md`](README.md), actualizado [`docs/plans/proximo-especial-programador-web.md`](docs/plans/proximo-especial-programador-web.md) y añadido [`docs/info/estado-sesion-2026-12-08.md`](docs/info/estado-sesion-2026-12-08.md).

### Corregido
- **SEO y redirecciones para Google Search Console:**
  - Alineada la última URL sin barra final en el JSON-LD de `/especiales/` (`https://tuanbyte.es/especiales/` en `src/pages/especiales/index.astro`).
  - Añadido `Disallow: /oauth` en `public/robots.txt`.
  - Protegido `src/pages/oauth.astro` para redirigir a `https://localhost:8000/api/oauth/callback` únicamente cuando llegan parámetros reales de OAuth (`code`, `error` o `state`).
- **Sitemap y catálogo de Especiales:** incorporada la ruta `/especiales/setup-programador-web/` en `public/sitemap.xml` y su tarjeta actualizada en `src/pages/especiales/index.astro`.

## [1.6.0] — 2026-11-04

Lanzamiento de la **Trilogía completa de Especiales de Taller** en Tuanbyte:
- **Parte 1:** `/especiales/taller-minimo/` (Con 100 € empiezas - Herramienta esencial).
- **Parte 2:** `/especiales/taller-maniobra/` (Cuando ya te manchas las manos - Mecánica avanzada: cadena, extractores, dinamométricas y análisis del cuadradillo en pulgadas).
- **Parte 3:** `/especiales/taller-moderno/` (El salto moderno: llaves de impacto a batería, carracas eléctricas y diagnosis electrónica OBD2).

### Añadido
- **Especial «Taller de maniobra» (`/especiales/taller-maniobra`)**:
  - 8 familias completas con fichas técnicas, vídeos de Tuanbyte y compras recomendadas (Carraca 1/2", cadena y radios, dinamométrica grande/pequeña, extractores mecánicos, vasos largos/Torx, purga de frenos, calibre/galgas, tornillo de banco y fluidos).
  - Bloque editorial técnico destacado: *«El enigma de las pulgadas: 1/4", 3/8" y 1/2" explicados en cristiano»* con historia y límites de rotura.
  - Tablas técnicas de dossier: marcas de maniobra, presupuestos, amortización taller vs casa y pares de apriete críticos.
- **Especial «Taller moderno» (`/especiales/taller-moderno`)**:
  - 6 familias modernas (Llave de impacto 1/2" con vasos Cr-Mo, taladro percutor brushless, carraca eléctrica, diagnosis OBD2 Bluetooth, escáner multimarca y cargador/multímetro).
  - Bloque editorial técnico destacado: *«El mapa de la diagnosis: del conector del móvil al escáner multimarca»* (Niveles 1, 2 y 3).
  - Tablas de dossier: comparativa de plataformas a batería (Parkside, Einhell, Milwaukee, Bosch), niveles de diagnosis y tabla de amortización.
- **Componente `Etapas.astro` interactivo**:
  - Cajas de ruta clicables con navegación bidireccional entre las tres entregas de la saga, indicador `Estás aquí` y anclas directas a las fichas.
- **Fotografía de catálogo generada con IA**:
  - Generadas las imágenes cenitales con fondo de papel kraft claro de taller y estética knolling para todas las familias y portadas de la Ruta 2 y Ruta 3.
- **Catálogo de Especiales (`/especiales/`) e índice `sitemap.xml`**:
  - Incorporadas las tarjetas de la Ruta 2 y Ruta 3 con sus enlaces y descripciones en la cuadrícula de reportajes.
- **Planificación del próximo especial (`docs/plans/proximo-especial-programador-web.md`)**:
  - Hoja de ruta completa para el especial sobre el setup y entorno del programador web (Linux, PHP, Node.js, IDEs y Agentes de IA).

## [1.5.4] — 2026-11-03

Actualización de precisión técnica en el aviso de cookies y la política de privacidad conforme a Google Consent Mode v2.

### Modificado y Mejorado

- **Aviso de Cookies (`src/components/Cookies.astro`)**:
  - Sustituida la frase imprecisa «Solo se carga si me das permiso» por una explicación exacta: «Solo guarda cookies y recopila estadísticas si me das permiso. Sin publicidad personalizada».
- **Política de Cookies (`src/pages/cookies.astro`)**:
  - Incorporada explicación exhaustiva sobre la arquitectura técnica de Google Consent Mode v2.
  - Documentación detallada del bloqueo estricto inicial en el EEE/Reino Unido/Suiza (`denied` en las cuatro señales: `analytics_storage`, `ad_storage`, `ad_user_data` y `ad_personalization`), la modalidad anónima sin cookies ante el rechazo y la actualización íntegra al aceptar sin perfilado publicitario.

## [1.5.2] — 2026-11-01

Corrección crítica de Google Consent Mode v2 para resolver el aviso de «Tasa de consentimiento del 0 % detectada en algunos territorios» en Google Analytics 4.

### Corregido

- **Google Consent Mode v2 delimitado por región**:
  - Restricción del estado `denied` predeterminado exclusivamente al territorio del Espacio Económico Europeo (EEE), Reino Unido y Suiza (`region: ['AT', 'BE', 'BG', ... 'GB', 'CH']`).
  - Para usuarios fuera del EEE (América Latina, EE. UU., etc.), el consentimiento nace concedido de acuerdo con las directrices de Google, eliminando la penalización de tasa de consentimiento del 0 % en tráfico internacional.
- **Concesión completa de señales de consentimiento**:
  - Al pulsar «Aceptar» en el aviso de cookies, `gtag('consent', 'update')` actualiza el paquete íntegro de señales (`analytics_storage`, `ad_storage`, `ad_user_data` y `ad_personalization`), evitando que GA4 reporte un 0 % de consentimiento en mediciones y datos de usuario.
  - Al pulsar «Solo lo necesario», se deniegan explícitamente todas las señales.
  - Si el usuario ya aceptó previamente (guardado en `localStorage`), la página se inicializa en `<head>` directamente con todas las señales concedidas.

## [1.5.1] — 2026-11-01

Alineación técnica de URLs canónicas, enlaces internos y sitemap para Google Search Console.

### Corregido

- **URLs canónicas con barra final (`trailingSlash: 'always'`)**:
  - Configurado `trailingSlash: 'always'` en `astro.config.mjs` para homogeneizar la generación de rutas estáticas con servidor web.
  - Actualizados todos los enlaces internos y el `sitemap.xml` para incluir siempre la barra final (`/cookies/`, `/privacidad/`, `/terminos/`, `/especiales/`), resolviendo los avisos de redirección 301 en Google Search Console.

## [1.5.0] — 2026-11-01

Tercer reportaje especial: **«El taller mínimo viable»** con su Ruta 1 completa,
fotografía de catálogo, dossier técnico ampliado y corrección integral del aviso
de cookies y Google Consent Mode v2.

### Añadido

- **Especial «El taller mínimo viable»** (`/especiales/taller-minimo`):
  - **Ruta 1 completa («Con 100 € empiezas»)**: 9 familias de herramientas
    (vasos 3/8", llaves fijas 6-22 mm, destornilladores, Allen en mm, alicates,
    llave de bujías, martillo/mazo de nylon, caballete/borriquetas y linterna
    frontal) con sus seis especificaciones de taller, descripciones y precios.
  - **Vídeos vinculados de Tuanbyte**: cada ficha enlaza vídeos del canal donde se
    usa la herramienta en reparaciones reales de la Honda CB250 (bujías NGK,
    zapatas de tambor, kit de arrastre, tensado de cadena).
  - **Componente `Etapas.astro`**: navegación visual por las tres etapas del taller
    con anclas `#ficha-<id>` para desplegar directamente la ficha correspondiente.
  - **Dossier técnico con 5 tablas**:
    1. *Las marcas, una a una*: marcas de súper/ferretería más las grandes
       referencias profesionales (**Milwaukee, DeWalt, Makita, Metabo y Facom**).
    2. *Los tres presupuestos*: rutas de 100 €, 300 € y 600 €.
    3. *Taller vs. Casa*: tabla económica de ahorro neto por operación
       (aceite, pastillas, bujías, kit de arrastre, batería, filtros).
    4. *Pares de apriete y dinamométricas*: valores en Nm y justificación de las
       tres llaves dinamométricas (1/4", 3/8" y 1/2").
    5. *Errores y trampas típicas*: las 5 trampas habituales del principiante
       (maletín de 200 piezas, llave inglesa en tornillos agarrotados, etc.).
- **Fotografía de producto**: 10 imágenes en alta resolución estilo catálogo
  cenital sobre fondo de papel kraft claro de taller (`public/images/especiales/taller-minimo/`),
  más tarjeta Open Graph (`og.png`, 1200×630 px) para compartir en redes.

### Corregido

- **Google Consent Mode v2**:
  - Lectura síncrona en `<head>` de `localStorage` (`tb-consent`) antes de declarar
    `gtag('consent', 'default')`, evitando el error de secuenciación y advertencias
    en Google Tag Assistant cuando el usuario ya había aceptado previamente.
  - Mantenimiento estricto de `ad_storage`, `ad_user_data` y `ad_personalization` en
    `'denied'` (solo se concede `analytics_storage` al aceptar, eliminando advertencias
    de Google Ads).
  - Añadido `'anonymize_ip': true` en la configuración de GA4.
  - El aviso de cookies y el botón «Revisar mi decisión» funcionan de manera homogénea
    en desarrollo y producción.

### Eliminado

- Retirados los placeholders SVG provisionales que decían "FOTO PENDIENTE".

## [1.4.4] — 2026-10-18

### Añadido

- Página puente `/oauth` para gestionar la autenticación y reenvío de código en el login de TikTok (app local).

## [1.4.3] — 2026-10-18

### Añadido

- Enlaces directos a las páginas de Privacidad y Términos de uso en el pie de página.

## [1.4.2] — 2026-10-18

### Añadido

- Páginas legales de Privacidad (`/privacidad`) y Términos de uso (`/terminos`) de TuanSocial.

## [1.4.1] — 2026-10-14

### Añadido

- Plan inicial y mapa de vídeos de Tuanbyte para el especial del taller mínimo.

## [1.4.0] — 2026-10-14

Migración de los especiales al catálogo: los reportajes dejan de vivir en un
proyecto aparte y pasan a ser **páginas de este sitio**, vestidas con el sistema
del taller.

### Añadido

- **Sección de especiales**: índice editorial en `/especiales` y los dos
  reportajes en `/especiales/guia-motos` y `/especiales/suvs-hev`.
- **Contenido portado completo**: portada, veredicto en banda de tinta, ranking
  multicriterio, fichas y los apéndices técnicos de cada reportaje (4 tablas en
  cada uno; en los SUVs, además, el cuadro didáctico *¿Qué es un HEV?*).
- **El garaje / el escaparate**: una sola rejilla donde cada tarjeta es su
  propia ficha. Cerrada enseña la foto recortada, el puesto y la nota; al
  abrirla se despliega a lo ancho con la ficha completa (especificaciones en
  filas, sello de mantenimiento casero y descripción), con la imagen creciendo
  de 96 a 208 px.
- **Un único componente de reportaje** (`especiales/shared/Reportaje.astro`):
  las dos páginas son solo configuración y datos, sin marcado duplicado.
- **Navegación multipágina**: la barra pasa a *El Taller* y *Especiales*, con
  estado activo; migas de pan dentro de los reportajes; el pie estrena columna
  *secciones* con esas dos entradas.
- **SEO por reportaje**: canónica, Open Graph propio, JSON-LD
  (`Article` + `BreadcrumbList`) y entradas en el `sitemap.xml`.
- **Cero JavaScript de framework**: se abandona React y su router (~270 KB de
  JS); las fichas se despliegan con `<details>` nativo.

### Cambiado

- La sección *Especiales* de la portada enlaza dentro del sitio y muestra las
  portadas de los modelos ganadores (antes, capturas del sitio antiguo).
- Retirados todos los enlaces de sección de la barra y del pie (y el submenú
  que los alojaba interinamente).

### Corregido

- Concordancia de género: el chip del ranking dice **ganadora** en las motos y
  **ganador** en los coches.
- La ficha abierta ya no duplica la fotografía ni deja hueco bajo la tarjeta, y
  en móvil deja de estirarse (el `h-full` de la rejilla se anula al abrir).
- Retirado el filete superior del bloque *Dossier*: era un resto del diseño
  antiguo y flotaba suelto bajo la rejilla.

### Eliminado

- Las capturas `anexo-*.png` del proyecto anterior.

[1.4.0]: ../../releases/tag/v1.4.0
## [1.3.0] — 2026-10-14

### Añadido

- **Google Analytics 4** (gtag.js, `G-JPK8PQEMEM`) en el `<head>`, cargado
  **solo en producción** (los builds de desarrollo no envían datos).
- **Consent Mode v2 con aviso de cookies** propio: todo denegado por defecto y
  la analítica solo se habilita si la persona acepta. La decisión se guarda en
  el navegador (almacenamiento local) y se puede revisar desde el pie.
- **Página `/cookies`** (Cookies y datos) explicando qué se guarda, para qué y
  cómo cambiar de opinión; enlazada desde el aviso, el pie y el `sitemap.xml`.
- El titular de las secciones funciona también fuera de la portada (enlaces
  absolutos).

## [1.2.0] — 2026-10-13

Release final de producción de **tuanbyte.es**.

### Añadido

- **Titular del hero**: «El taller de Tuanbyte» (antes «El catálogo del
  taller»), con **meta título** orientado a búsqueda — «Tuanbyte — mecánica
  casera, parcela, bricolaje y tecnología» — e **imagen Open Graph**
  regenerada con el titular nuevo.
- **Guía de despliegue reescrita** con la configuración de dominio ya
  resuelta: raíz con A/AAAA, `www` con CNAME directo a `antoniohh.github.io`,
  certificado único que cubre los dos nombres y **Enforce HTTPS** activado.
  Explicación del montaje en el `README.md` y snapshot DNS actualizado.
- **Los especiales, en su nueva casa**: `especiales.tuanbyte.es` (repo
  *Especiales* v1.3.4, con CNAME, canónica, OG, sitemap y robots migrados) y
  enlazados desde este catálogo y su pie.

### Cambiado

- **Línea de edición** sin «10 años en YouTube»: queda «edición continua —
  enero de 2016 a <mes> de <año>», cuerpо 24 px y una sola línea.
- **Sello del pie**: «10 años creando contenido».
- **Contacto**: sin el rótulo «correo» y sin margen superior en el párrafo del
  email.

## [1.1.1] — 2026-10-13

Release de producción de **tuanbyte.es**. Sobre el esqueleto de la 1.0.x, esta
versión pone la marca, el contenido real y la licencia.

### Añadido

- **Marca del canal**: escudo como favicon (48/96/180 px) y cabecera, y
  tipografía de marca (Barlow 900, identificada del propio escudo) reservada
  al wordmark.
- **Listas de reproducción reales** del canal (scrape de `/playlists` con
  fallback), filtradas a ≥ 5 vídeos, con enlace «ver lista».
- **Sección de contacto** rediseñada como tarjeta: correo en manuscrita y
  redes con su identificador real.
- **Colofón de pie** con marca, sello de años y enlaces de sección; banda roja
  de marca al cierre.
- **Copyright**: `LICENSE` con el texto legal completo de CC BY 4.0, fórmula
  de atribución y enlace a la licencia desde el pie; `CHANGELOG.md` y
  `README.md` de proyecto.
- **Rebuild diario programado** (cron `06:17 UTC`) para refrescar vídeos y
  fecha de edición sin intervención.
- **Dominio resuelto**: raíz en GitHub Pages con registro A/AAAA y
  `www.tuanbyte.es` con CNAME directo a `antoniohh.github.io`, de modo que un
  único certificado cubre ambos nombres; `www` redirige al raíz y **Enforce
  HTTPS** queda activado. Sin SSL de Strato.
- **Línea de edición** en el hero: «edición continua — enero de 2016 a <mes> de
  <año> · N años en YouTube», con los años calculados en build.

### Cambiado

- **Copy revisado al español de España**, término a término (suscríbete,
  vídeo n.º, ver el vídeo, «Especiales» en lugar de «Folletos anexos»).
- **Cadena de datos de vídeos** reordenada: scrape de la pestaña Vídeos →
  feed RSS (filtrando Shorts) → fallback local. Fuera los Shorts del catálogo.
- **Cabecera**: aire simétrico (78 px) y navegación móvil en tira de 4
  pestañas a lo ancho.
- **Tarjetas de Especiales**: marco limpio, sin el canto desplazado que
  parecía un borde descuadrado.
- `package.json` con descripción, repositorio, `homepage` y Node ≥ 22.

### Corregido

- Fecha de edición mal parseada (llegó a mostrar «diciembre» en octubre).
- Capturas de los especiales con una línea roja heredada en el borde superior.

### Eliminado

- El motivo `>_` del placeholder inicial (no pertenece a la marca).
- La cuenta de GitHub inexistente de la sección de contacto y del JSON-LD.
- La carpeta `legacy/` con la vieja landing de 2022.

## [1.0.0] — 2026-10-12

Puesta en marcha del proyecto en ocho pasos taggeados (`v1.0.0` → `v1.0.7`):

- **v1.0.0** — Esqueleto Astro + Tailwind, workflow de GitHub Pages y `CNAME`
  (`tuanbyte.es`).
- **v1.0.1** — Landing completa: hero, últimos vídeos y departamentos.
- **v1.0.2** — Mundo visual «catálogo de barrio».
- **v1.0.3** — Dirección de arte documentada (`DESIGN.md`, `design.json`) y
  correcciones del review.
- **v1.0.4** — Restauración de `legacy/`.
- **v1.0.5** — Retirada de `legacy/` (decisión del autor).
- **v1.0.6** — Open Graph propia, JSON-LD y pulido de rendimiento.
- **v1.0.7** — Estado de sesión documentado.

[1.5.2]: ../../releases/tag/v1.5.2
[1.5.1]: ../../releases/tag/v1.5.1
[1.5.0]: ../../releases/tag/v1.5.0
[1.4.0]: ../../releases/tag/v1.4.0
[1.3.0]: ../../releases/tag/v1.3.0
[1.2.0]: ../../releases/tag/v1.2.0
[1.1.1]: ../../releases/tag/v1.1.1
[1.0.0]: ../../releases/tag/v1.0.0
