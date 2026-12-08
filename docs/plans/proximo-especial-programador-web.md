# Plan: Especial «El entorno del programador web»

> **Estado: Implementado en v1.7.0** — `/especiales/setup-programador-web/`

Cuarto gran bloque especial del catálogo de **Tuanbyte**. Rediseñado en la v1.7.0 para abandonar el borrador genérico con ranking artificial y reflejar fielmente **cómo monta, programa y despliega Antonio (Tuanbyte) sus proyectos web reales**, en lenguaje cercano y sin adornos innecesarios.

---

## 1. Enfoque editorial final

* **Lenguaje humano y útil:** español de España, directo, con los tecnicismos exactos para programadores web y sin pose.
* **Formato propio de guía técnica:** abandona el molde de ranking `0–10` (las piezas no compiten entre sí) y adopta una guía en **7 capítulos** con índice clicable, enlaces verificados a webs y repositorios oficiales y bloques de consola copiables (`CodeBlock.astro`).
* **Imágenes coherentes con `DESIGN.md`:** fotografía cenital sobre papel kraft con iluminación natural de taller (`portada.jpg`, `cap-sistemas.jpg`, `cap-servidor.jpg`, `cap-terminal.jpg`, `cap-editor.jpg`, `cap-stack.jpg`, `cap-despliegue.jpg`, `cap-ia.jpg` y `og.png` a `1200×630`).
* **Vídeos honestos:** enlazado el vídeo real ya publicado en el canal (`A7-9jrl--GQ`, *Configura Zorin OS Linux para Desarrollo Web: Java, PHP, NodeJS, MySQL y Apache*) y marcados los demás capítulos limpiamente como *Próximamente en el canal*.

---

## 2. Estructura publicada (7 capítulos)

1. **01 · Sistemas operativos (`#sistemas-operativos`):** Ubuntu, Linux Mint y Zorin OS (mencionando otras distribuciones populares), por qué no usamos macOS (coste/necesidad) y Windows sin WSL montado de forma **portable en `C:\Dev\`** (mapa de carpetas, `PATH` de usuario y scripts `.bat` reales).
2. **02 · Servidor web y bases de datos (`#servidor-y-bases-de-datos`):** Apache 2, PHP (y multiversión con PPA Ondřej Surý), Composer, Symfony CLI, MySQL/MariaDB (servicio de sistema o portable bajo demanda) y SQLite.
3. **03 · La terminal (`#la-terminal`):** terminales nativas de Ubuntu/Mint/Zorin, alternativas modernas (**Ghostty** y **Warp** con webs e instalación) y **Cmder** para el entorno portable en Windows.
4. **04 · El editor de código (`#editor-de-codigo`):** repaso rápido a otros editores populares (PhpStorm, Neovim, Zed, Sublime Text) centrado en **Visual Studio Code** (Linux + modo portable Windows, extensiones curadas y fuentes Fira Code / Cascadia Code).
5. **05 · El stack web: PHP, JavaScript y cinco rutas reales (`#stack-php-javascript`):**
   * **PHP:** Symfony y Slim.
   * **JavaScript (Node.js y npm):**
     * **Ruta 1:** React + Vite + Tailwind CSS + Lucide.
     * **Ruta 2:** Angular + Bootstrap + Bootstrap Icons.
     * **Ruta 3:** Astro (explicando qué es y enlazando proyectos públicos: `tuanbyte.es`, `luzextremadura.es`, `gasolinerasextremadura.es`, `embalses.antoniohorrillo.com`, `glucoluna.antoniohorrillo.com` y `antoniohorrillo.com`).
     * **Ruta 4:** Desarrollo combinado React + PHP (`Asentura`, `Hooper`, `Brody`, `AudiHOY`, build en `public/build` orquestado desde `composer.json`, trabajando por separado o a la vez con ayuda de IA).
     * **Ruta 5:** Full-Stack JavaScript con React + Vite + Tailwind + Lucide + Express en monorepo (`Nexo`, solo arquitectura general, sin datos privados).
   * Apoyos transversales: Git / GitHub Desktop, FileZilla, TypeScript / ESLint / Prettier y SQLite.
6. **06 · Despliegue y publicación (`#despliegue-y-publicacion`):** GitHub Pages + GitHub Actions con `cron` y `public/CNAME`, hostings compartidos clásicos (Apache + PHP + MySQL) y servidores VPS propios como **Oracle Cloud Free Tier** (con referencia a `TuanSocial`).
7. **07 · Inteligencia Artificial (`#inteligencia-artificial`, capítulo propio con banda destacada):** cómo ha cambiado el oficio, familias de modelos sin atarnos a versiones (Gemini, Claude, OpenAI y modelos chinos como Qwen/DeepSeek), Gemini en consola, Antigravity (IDE y CLI), OpenCode, IA local con **`llama.cpp`** en gráfica de **8 GB** (Gemma/Qwen) y ejemplos copiables en JavaScript y PHP para integrarlo en apps web locales.
