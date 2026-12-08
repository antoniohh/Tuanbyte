import type { Chapter, QuickTable, VideoRef } from "../types";

export const VIDEO_ZORIN_DEV: VideoRef = {
  status: "live",
  id: "A7-9jrl--GQ",
  title:
    "Configura Zorin OS Linux para Desarrollo Web: Java, PHP, NodeJS, MySQL y Apache",
  note: "El vídeo del canal donde montamos paso a paso el entorno base en Linux con Apache, PHP, MySQL y Node.js.",
};

export const portadaCfg = {
  subtitle: "Linux, Windows portable, PHP, JavaScript, despliegue e Inteligencia Artificial",
  title: "El entorno del programador web",
  intro:
    "Así es como monto y uso a diario mi ordenador para programar web. Nada de listas imposibles con treinta programas de moda ni de complicarse la vida para parecer más listo: aquí está el entorno real con el que trabajo en PHP y JavaScript, desde el sistema operativo hasta el despliegue y la IA en local.",
  intro2:
    "Centrado en Linux (Ubuntu, Linux Mint y Zorin OS) y con una alternativa limpia y portable para Windows en una sola carpeta C:\\Dev\\, con enlaces a las webs oficiales, repositorios, proyectos reales y líneas de consola listas para copiar.",
  img: "/images/especiales/setup-programador-web/portada.jpg",
  imgAlt:
    "Mesa de trabajo de desarrollo web sobre papel kraft: teclado mecánico, SSD portátil, tarjeta gráfica de doble ventilador, ratón y libreta técnica",
  caption: "puesto de desarrollo · herramientas reales de trabajo",
  strip: [
    "7 capítulos prácticos",
    "PHP + JavaScript + Astro",
    "Linux y Windows portable",
    "Despliegue e IA en local",
  ],
};

export const chapters: Chapter[] = [
  {
    n: 1,
    id: "sistemas-operativos",
    shortTitle: "Sistemas operativos",
    title: "El sistema operativo: Linux primero, Windows portable y por qué no Mac",
    summary:
      "Ubuntu, Linux Mint y Zorin OS como base principal, el motivo por el que no usamos Mac y cómo montar Windows sin WSL en una carpeta C:\\Dev\\.",
    marker: "la base sobre la que corre todo lo demás",
    img: "/images/especiales/setup-programador-web/cap-sistemas.jpg",
    imgAlt:
      "Portátil cerrado junto a una unidad SSD externa, llaves USB y cable USB-C sobre papel kraft",
    imgCaption: "escritorio linux nativo y carpeta portable en unidad externa",
    intro: [
      "Antes de hablar de frameworks, editores o inteligencia artificial hay que decidir dónde vas a trabajar todos los días. Un sistema operativo cómodo, estable y que no te pelee cada vez que actualizas vale mucho más que el último truco de moda.",
      "En mi caso trabajo principalmente en Linux, mantengo una forma muy concreta y ordenada de trabajar en Windows cuando toca, y dejo fuera macOS por una cuestión puramente práctica y económica.",
    ],
    subsections: [
      {
        id: "linux-escritorio",
        title: "Linux de escritorio: Ubuntu, Linux Mint y Zorin OS",
        paragraphs: [
          "En Linux hay distribuciones estupendas y muy conocidas entre programadores —Fedora, Debian, Arch o Pop!_OS tienen comunidades enormes y funcionan muy bien—. Sin embargo, en esta guía nos centramos en Ubuntu, Linux Mint y Zorin OS porque son las tres con las que trabajo de verdad.",
          "Las tres comparten base Ubuntu/Debian. Eso significa que los comandos de terminal son prácticamente idénticos, la mayoría de herramientas traen paquete oficial .deb o repositorio propio, y si alguna vez algo se tuerce encuentras la solución en dos minutos. Si vienes de Windows, Linux Mint o Zorin OS te hacen la transición muy suave; si prefieres ir directo a la referencia más extendida, Ubuntu LTS es una apuesta segura.",
        ],
        links: [
          { label: "Ubuntu Desktop", href: "https://ubuntu.com/download/desktop", kind: "web" },
          { label: "Linux Mint", href: "https://linuxmint.com/", kind: "web" },
          { label: "Zorin OS", href: "https://zorin.com/os/", kind: "web" },
        ],
        snippets: [
          {
            title: "Puesta a punto inicial en Ubuntu / Mint / Zorin",
            lang: "bash",
            code: `sudo apt update && sudo apt upgrade -y
sudo apt install -y build-essential curl wget git unzip \\
  ca-certificates gnupg software-properties-common jq btop`,
            note: "Con esto dejas el sistema actualizado y con las utilidades básicas (compilación, curl, git, certificados, jq para leer JSON y btop para vigilar consumo).",
          },
        ],
      },
      {
        id: "por-que-no-mac",
        title: "¿Y macOS?",
        paragraphs: [
          "Muchos desarrolladores trabajan en Mac y hay motivos lógicos para ello: buena batería, entorno Unix de serie y portátiles muy bien construidos. No hay nada en contra de quien lo usa.",
          "Dicho eso, para el desarrollo web que hacemos aquí no lo necesitamos. El coste de entrada —y más aún en cuanto subes memoria RAM y almacenamiento— es muy elevado frente a un equipo con Linux que hace exactamente el mismo trabajo igual de rápido. Por eso en esta guía no vamos a entrar en Mac.",
        ],
      },
      {
        id: "windows-portable",
        title: "Windows sin WSL: todo el entorno portable en C:\\Dev\\",
        paragraphs: [
          "En Windows mucha gente tira de WSL para tener un Linux dentro de Windows. Es una opción válida si te encaja, pero yo en Windows prefiero no depender de capas intermedias ni de instaladores que van dejando servicios y entradas repartidas por todo el sistema.",
          "Mi método consiste en reunir todas las herramientas de desarrollo web en una única carpeta —por ejemplo C:\\Dev\\— usando sus versiones comprimidas o portables: Apache, PHP, MySQL, Node.js, Composer, Symfony CLI, Git, Cmder, VS Code, FileZilla, PuTTY y OpenCode. Después solo tienes que añadir esas rutas a las variables de entorno de usuario (PATH) para que cualquier terminal reconozca los comandos al instante.",
          "La gran ventaja es la limpieza: no necesitas permisos de administrador, puedes tener varios ficheros php.ini preparados para cambiar de versión de PHP en segundos, arrancas MySQL únicamente cuando vas a programar y, si cambias de ordenador, te llevas la carpeta entera y sigues trabajando.",
        ],
        bullets: [
          {
            label: "C:\\Dev\\apache y C:\\Dev\\php",
            text: "Binarios oficiales de Apache Lounge y PHP para Windows, con una carpeta php_ini_files aparte para conservar las configuraciones de distintas versiones.",
          },
          {
            label: "C:\\Dev\\mysql8",
            text: "MySQL en formato ZIP con su propio my.ini y dos pequeños scripts .bat para levantar el servidor en consola y abrir el cliente solo cuando hace falta.",
          },
          {
            label: "C:\\Dev\\composer y C:\\Dev\\symfony",
            text: "composer2.phar envuelto en un composer.bat de una línea y el ejecutable oficial de Symfony CLI.",
          },
          {
            label: "C:\\Dev\\nodejs y C:\\Dev\\git",
            text: "Node.js en ZIP (con npm, pnpm y Angular CLI) y PortableGit para tener git listo en cualquier ventana.",
          },
          {
            label: "C:\\Dev\\cmder, vscode y opencode",
            text: "Terminal Cmder portable, Visual Studio Code en modo portable (con su carpeta data dentro) y el binario de OpenCode.",
          },
          {
            label: "C:\\Dev\\filezilla y putty",
            text: "Cliente SFTP para subir proyectos a hostings clásicos de Apache/PHP y acceso SSH rápido desde Windows.",
          },
        ],
        links: [
          { label: "Apache Lounge (Windows)", href: "https://www.apachelounge.com/download/", kind: "web" },
          { label: "PHP para Windows", href: "https://windows.php.net/download/", kind: "web" },
          { label: "MySQL ZIP Archive", href: "https://dev.mysql.com/downloads/mysql/", kind: "web" },
          { label: "Node.js Binarios", href: "https://nodejs.org/en/download", kind: "web" },
          { label: "PortableGit", href: "https://git-scm.com/downloads/win", kind: "web" },
          { label: "Cmder", href: "https://cmder.app/", kind: "web" },
        ],
        snippets: [
          {
            title: "Variables de entorno de usuario (PATH) en Windows",
            lang: "powershell",
            code: `# Rutas que añadimos en "Editar variables de entorno para tu cuenta" -> Path
C:\\Dev\\php
C:\\Dev\\composer
C:\\Dev\\symfony
C:\\Dev\\nodejs
C:\\Dev\\git\\cmd
C:\\Dev\\mysql8\\bin
C:\\Dev\\apache\\bin
C:\\Dev\\opencode`,
            note: "Al añadirlas al PATH de tu usuario, puedes abrir cualquier terminal (Cmder, PowerShell o la consola de VS Code) y lanzar php -v, composer, node o symfony directamente.",
          },
          {
            title: "Scripts reales de arranque en C:\\Dev\\",
            lang: "bat",
            code: `:: C:\\Dev\\composer\\composer.bat
@php "%~dp0composer2.phar" %*

:: C:\\Dev\\mysql8\\start_mysql.bat
@echo off
cd /d C:\\Dev\\mysql8\\bin
mysqld --defaults-file=C:\\Dev\\mysql8\\my.ini --console

:: C:\\Dev\\mysql8\\mysql_client.bat
@echo off
cd /d C:\\Dev\\mysql8\\bin
mysql -u root -p`,
            note: "Tres ficheros diminutos que te permiten arrancar y parar MySQL a voluntad sin dejar servicios corriendo en segundo plano.",
          },
        ],
      },
    ],
    video: VIDEO_ZORIN_DEV,
  },

  {
    n: 2,
    id: "servidor-y-bases-de-datos",
    shortTitle: "Apache, PHP y BD",
    title: "Servidor web y bases de datos: Apache, PHP, MySQL y SQLite",
    summary:
      "Cómo instalar Apache 2, PHP con sus extensiones reales, Composer, Symfony CLI, MySQL/MariaDB (clásico o portable) y SQLite en Linux.",
    marker: "el motor local para programar sin sorpresas",
    img: "/images/especiales/setup-programador-web/cap-servidor.jpg",
    imgAlt:
      "Mini servidor negro mate sobre papel kraft junto a dos cables Ethernet enrollados, un módulo SSD NVMe y un destornillador de precisión",
    imgCaption: "servidor local, almacenamiento y red sin capas innecesarias",
    intro: [
      "Para desarrollar en PHP no necesitas montar una infraestructura compleja desde el minuto uno. Con Apache, PHP bien configurado con sus extensiones, Composer y una base de datos limpia tienes un entorno local rápido y muy parecido a lo que luego te vas a encontrar en la mayoría de servidores y hostings.",
    ],
    subsections: [
      {
        id: "apache-y-php",
        title: "Apache 2 y PHP en Ubuntu, Mint y Zorin",
        paragraphs: [
          "Apache sigue siendo el servidor web más agradecido para trabajar en local con proyectos PHP: sus ficheros .htaccess, sus VirtualHosts y su integración directa con PHP llevan décadas funcionando sin dar guerra.",
          "Si solo necesitas la versión de PHP que trae tu distribución, basta con instalarlo desde los repositorios oficiales. Si mantienes proyectos antiguos junto a otros nuevos —por ejemplo convivir con PHP 8.1 y PHP 8.4 en la misma máquina—, el PPA de Ondřej Surý es la forma más limpia de tener varias versiones instaladas y cambiar entre ellas cuando te haga falta.",
        ],
        links: [
          { label: "Apache HTTP Server", href: "https://httpd.apache.org/", kind: "web" },
          { label: "PHP Oficial", href: "https://www.php.net/", kind: "web" },
          { label: "PPA PHP Ondřej Surý", href: "https://launchpad.net/~ondrej/+archive/ubuntu/php", kind: "repo" },
        ],
        snippets: [
          {
            title: "Instalar Apache 2, PHP y extensiones habituales",
            lang: "bash",
            code: `# 1. (Opcional) Añadir el PPA de Ondřej Surý si quieres elegir o combinar versiones de PHP
sudo add-apt-repository ppa:ondrej/php -y
sudo apt update

# 2. Instalar Apache, PHP 8.4 y las extensiones que piden Symfony, Slim, MySQL y SQLite
sudo apt install -y apache2 libapache2-mod-php8.4 php8.4-cli php8.4-mysql php8.4-sqlite3 \\
  php8.4-mbstring php8.4-xml php8.4-curl php8.4-intl php8.4-zip php8.4-gd

# 3. Activar mod_rewrite (imprescindible para rutas limpias en Symfony y Slim)
sudo a2enmod rewrite
sudo systemctl restart apache2`,
            note: "Si tienes más de una versión instalada, cambia la de consola con: sudo update-alternatives --config php (y en Apache con a2dismod / a2enmod).",
          },
        ],
      },
      {
        id: "composer-y-symfony-cli",
        title: "Composer y Symfony CLI",
        paragraphs: [
          "Composer es el gestor de dependencias de PHP: sin él hoy no arrancas ningún proyecto moderno ni de Symfony ni de Slim. Lo suyo es instalarlo una sola vez en /usr/local/bin/composer para tenerlo disponible en cualquier carpeta.",
          "Si trabajas con Symfony, merece mucho la pena instalar también Symfony CLI: te crea proyectos nuevos en un comando y trae un servidor local ligero con soporte HTTPS muy cómodo para pruebas rápidas.",
        ],
        links: [
          { label: "Composer", href: "https://getcomposer.org/", kind: "web" },
          { label: "Composer (GitHub)", href: "https://github.com/composer/composer", kind: "repo" },
          { label: "Symfony CLI", href: "https://symfony.com/download", kind: "web" },
        ],
        snippets: [
          {
            title: "Instalar Composer y Symfony CLI en Linux",
            lang: "bash",
            code: `# Composer (instalación oficial global)
php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"
sudo php composer-setup.php --install-dir=/usr/local/bin --filename=composer
rm composer-setup.php

# Symfony CLI (repositorio oficial Cloudsmith)
curl -1sLf 'https://dl.cloudsmith.io/public/symfony/stable/setup.deb.sh' | sudo -E bash
sudo apt install -y symfony-cli

# Comprobación
composer --version && symfony version`,
          },
        ],
      },
      {
        id: "mysql-y-sqlite",
        title: "Bases de datos: MySQL / MariaDB y SQLite",
        paragraphs: [
          "Para proyectos web completos con varias tablas, usuarios y relaciones, MySQL (o su hermano compatible MariaDB) es el estándar que te vas a encontrar tanto en desarrollo como en producción. En Linux puedes instalarlo como servicio del sistema en dos líneas, o —como hago yo también en mi propio equipo en /opt/mysql-portable— dejar un paquete binario portable con un script start.sh y otro stop.sh para arrancarlo únicamente cuando lo necesitas.",
          "Y no subestimes SQLite. Para herramientas internas, aplicaciones locales, prototipos o webs pequeñas, tener toda la base de datos en un único archivo .sqlite sin levantar ningún servidor te ahorra tiempo, memoria y dolores de cabeza. PHP ya lo soporta de fábrica con la extensión php-sqlite3.",
        ],
        links: [
          { label: "MySQL", href: "https://www.mysql.com/", kind: "web" },
          { label: "MariaDB", href: "https://mariadb.org/", kind: "web" },
          { label: "SQLite", href: "https://www.sqlite.org/", kind: "web" },
        ],
        snippets: [
          {
            title: "Instalar MySQL / MariaDB y SQLite en Ubuntu, Mint o Zorin",
            lang: "bash",
            code: `# Opción estándar de sistema (MariaDB o MySQL)
sudo apt install -y mariadb-server sqlite3

# Asistente de seguridad inicial (contraseña de root y limpieza)
sudo mysql_secure_installation

# Comprobar cliente SQLite
sqlite3 --version`,
            note: "Si prefieres no dejar la base de datos arrancando sola al encender el PC: sudo systemctl disable mariadb y la levantas solo cuando programes con sudo systemctl start mariadb.",
          },
        ],
      },
    ],
    video: VIDEO_ZORIN_DEV,
  },

  {
    n: 3,
    id: "la-terminal",
    shortTitle: "La terminal",
    title: "La terminal: nativas de Linux, Ghostty y Warp",
    summary:
      "Por qué la consola es la pieza central del flujo de trabajo, qué ofrecen las terminales que ya trae el sistema y cómo instalar Ghostty o Warp.",
    marker: "donde ejecutas, pruebas y hablas con tus herramientas",
    img: "/images/especiales/setup-programador-web/cap-terminal.jpg",
    imgAlt:
      "Teclado mecánico compacto gris oscuro con teclas crema y dos teclas en rojo minio sobre papel kraft y mesa de madera",
    imgCaption: "teclado primero · menos ratón y más control directo",
    intro: [
      "Cuando empiezas a programar puede dar respeto abrir la pantalla negra, pero en cuanto llevas un par de meses trabajando con Git, Composer, npm, Symfony o agentes de IA te das cuenta de que la terminal es el sitio más rápido y claro para hacer casi todo.",
      "No hace falta pasar una tarde tuneando colores ni instalando cien plugins para sacarle partido. Lo importante es tener una terminal rápida, con buena letra y pestañas cómodas.",
    ],
    subsections: [
      {
        id: "terminales-nativas",
        title: "Las terminales nativas de Ubuntu, Linux Mint y Zorin OS",
        paragraphs: [
          "Lo primero y más honesto: la terminal que ya viene instalada de serie en Ubuntu, Linux Mint y Zorin OS (GNOME Terminal o la terminal de Cinnamon según escritorio) sirve perfectamente para trabajar profesionalmente desde el primer día.",
          "Abre al instante, se integra con los atajos del sistema (Ctrl + Alt + T para abrir, Ctrl + Shift + T para nueva pestaña), gestiona bien los colores y no tienes que mantener nada externo. Si estás empezando, quédate con la nativa, ponle una fuente cómoda para código y céntrate en programar.",
        ],
      },
      {
        id: "ghostty-y-warp",
        title: "Si quieres dar un salto: Ghostty y Warp",
        paragraphs: [
          "Cuando pasas muchas horas dentro de la consola —con varias pestañas divididas, servidores locales y herramientas de IA— merece la pena probar terminales modernas pensadas para ir aún más finas. Dos de las más interesantes hoy son Ghostty y Warp.",
          "Ghostty apuesta por la velocidad pura y la sencillez: aceleración por GPU, configuración en un solo archivo de texto limpio y cero cosas sobrando en pantalla. Es la que tengo instalada en este Ubuntu.",
          "Warp toma el camino opuesto y muy cómodo para quien busca ayuda visual: agrupa cada comando y su salida en bloques independientes, permite editar la línea de comandos casi como un editor de texto normal y trae utilidades integradas para buscar comandos y flujos.",
        ],
        links: [
          { label: "Ghostty", href: "https://ghostty.org/", kind: "web" },
          { label: "Ghostty (GitHub)", href: "https://github.com/ghostty-org/ghostty", kind: "repo" },
          { label: "Warp", href: "https://www.warp.dev/", kind: "web" },
          { label: "Warp Linux", href: "https://docs.warp.dev/getting-started/getting-started-with-warp", kind: "docs" },
        ],
        snippets: [
          {
            title: "Instalar Ghostty en Ubuntu / Mint / Zorin",
            lang: "bash",
            code: `# En Ubuntu 26.04 y posteriores ya viene en los repositorios oficiales:
sudo apt update && sudo apt install -y ghostty

# En Ubuntu 24.04 LTS, Linux Mint o Zorin OS (mediante PPA comunitario):
sudo add-apt-repository ppa:mkasberg/ghostty-ubuntu -y
sudo apt update && sudo apt install -y ghostty`,
          },
          {
            title: "Instalar Warp en Ubuntu / Mint / Zorin",
            lang: "bash",
            code: `# Descarga el paquete .deb oficial desde https://www.warp.dev/
# y después instálalo desde la carpeta Descargas:
sudo apt install ./warp-terminal_*.deb`,
            note: "Al instalar el .deb con apt, Warp añade automáticamente su repositorio para recibir actualizaciones con el resto del sistema.",
          },
        ],
      },
      {
        id: "terminal-windows-portable",
        title: "Y si estás en tu carpeta portable de Windows: Cmder",
        paragraphs: [
          "En el entorno portable C:\\Dev\\ de Windows, Cmder te resuelve la papeleta sin instalar nada: lo descomprimes en C:\\Dev\\cmder, trae pestañas, colores legibles, integración con Git y te permite usar comandos habituales como ls, grep o curl junto con todos los binarios que metiste en el PATH.",
        ],
        links: [
          { label: "Cmder", href: "https://cmder.app/", kind: "web" },
          { label: "Cmder (GitHub)", href: "https://github.com/cmderdev/cmder", kind: "repo" },
        ],
      },
    ],
    video: {
      status: "upcoming",
      title: "Terminales en Linux para programar: nativa, Ghostty y Warp cara a cara",
      note: "vídeo en guión para el canal.",
    },
  },

  {
    n: 4,
    id: "editor-de-codigo",
    shortTitle: "Editor de código",
    title: "El editor de código: Visual Studio Code (y el resto)",
    summary:
      "Un repaso rápido a otros editores que usan muchos compañeros y cómo dejamos limpio y cómodo Visual Studio Code en Linux y en Windows portable.",
    marker: "donde pasas la mayor parte de la jornada",
    img: "/images/especiales/setup-programador-web/cap-editor.jpg",
    imgAlt:
      "Cuaderno abierto con bocetos limpios de interfaz en tinta negra y roja junto a un ratón negro, regla metálica, rotuladores técnicos y taza de café sobre papel kraft",
    imgCaption: "orden en el escritorio y en el editor",
    intro: [
      "El editor de código es como las llaves del taller: cada uno tiene sus manías y al final lo que importa es que te encuentres cómodo con él y no te frene. Aquí no hay bandos.",
    ],
    subsections: [
      {
        id: "otros-editores",
        title: "Qué usan otros desarrolladores",
        paragraphs: [
          "Si miras alrededor en desarrollo web verás cuatro grandes opciones muy respetables aparte de VS Code:",
        ],
        bullets: [
          {
            label: "PhpStorm y WebStorm (JetBrains)",
            text: "IDEs completísimos que lo traen todo resuelto de fábrica, especialmente potentes en proyectos grandes de Symfony o Angular. Son de pago y algo más pesados en memoria.",
          },
          {
            label: "Neovim",
            text: "Un editor en terminal rapidísimo que se maneja entero con el teclado. Quien lo domina vuela, pero requiere tiempo para aprender su forma de trabajar.",
          },
          {
            label: "Zed",
            text: "Editor moderno muy ligero y veloz que está ganando mucho terreno en Linux y macOS.",
          },
          {
            label: "Sublime Text",
            text: "Un clásico ligerísimo que abre archivos enormes al instante, aunque hoy muchos desarrolladores prefieren el ecosistema de extensiones de VS Code.",
          },
        ],
        links: [
          { label: "JetBrains PhpStorm", href: "https://www.jetbrains.com/phpstorm/", kind: "web" },
          { label: "Neovim", href: "https://neovim.io/", kind: "web" },
          { label: "Zed", href: "https://zed.dev/", kind: "web" },
          { label: "Sublime Text", href: "https://www.sublimetext.com/", kind: "web" },
        ],
      },
      {
        id: "vscode-mi-editor",
        title: "El mío: Visual Studio Code",
        paragraphs: [
          "Mi editor diario es Visual Studio Code. Es gratuito, funciona igual en Linux y en Windows, tiene soporte de sobra para PHP, JavaScript, TypeScript, Symfony, React, Angular y Tailwind, y si mantienes controladas las extensiones va muy fluido.",
          "En Linux se instala en un minuto con el repositorio oficial de Microsoft para que se actualice solo con apt. En tu carpeta C:\\Dev\\vscode de Windows basta con bajar la versión ZIP oficial y crear una carpeta llamada data dentro: así VS Code guarda sus ajustes y extensiones dentro de tu carpeta portable sin tocar el resto del ordenador.",
          "El único truco para que no se vuelva pesado es no instalarle cuarenta cosas que no usas. Con soporte de lenguaje, ESLint, Prettier, Twig, Apache Conf, DotENV y un par de utilidades de lectura tienes un editor redondo. Y si además instalas Fira Code o Cascadia Code, leer código durante horas cansa bastante menos la vista.",
        ],
        links: [
          { label: "Visual Studio Code", href: "https://code.visualstudio.com/", kind: "web" },
          { label: "Modo Portable (Docs)", href: "https://code.visualstudio.com/docs/editor/portable", kind: "docs" },
          { label: "Fira Code", href: "https://github.com/tonsky/FiraCode", kind: "repo" },
          { label: "Cascadia Code", href: "https://github.com/microsoft/cascadia-code", kind: "repo" },
        ],
        snippets: [
          {
            title: "Instalar VS Code y fuentes para código en Ubuntu / Mint / Zorin",
            lang: "bash",
            code: `# 1. Añadir clave y repositorio oficial de Microsoft
wget -qO- https://packages.microsoft.com/keys/microsoft.asc | gpg --dearmor > microsoft.gpg
sudo install -D -o root -g root -m 644 microsoft.gpg /usr/share/keyrings/microsoft.gpg
rm -f microsoft.gpg

echo "deb [arch=amd64 signed-by=/usr/share/keyrings/microsoft.gpg] https://packages.microsoft.com/repos/code stable main" \\
  | sudo tee /etc/apt/sources.list.d/vscode.list > /dev/null

# 2. Instalar VS Code y fuentes monoespaciadas cómodas
sudo apt update && sudo apt install -y code fonts-firacode fonts-cascadia-code`,
          },
          {
            title: "Extensiones útiles para este stack (sin llenar el editor de basura)",
            lang: "bash",
            code: `code --install-extension ms-ceintl.vscode-language-pack-es
code --install-extension dbaeumer.vscode-eslint
code --install-extension esbenp.prettier-vscode
code --install-extension mblode.twig-language-2
code --install-extension mrmlnc.vscode-apache
code --install-extension mikestead.dotenv
code --install-extension ecmel.vscode-html-css
code --install-extension aaron-bond.better-comments`,
            note: "Si además haces proyectos con Astro (como esta propia web), añade astro-build.astro-vscode.",
          },
        ],
      },
    ],
    video: {
      status: "upcoming",
      title: "Cómo configuro Visual Studio Code para PHP y JavaScript sin sobrecargarlo",
      note: "próximamente en el canal.",
    },
  },

  {
    n: 5,
    id: "stack-php-javascript",
    shortTitle: "PHP, JS y arquitecturas",
    title: "El stack de desarrollo web: PHP, JavaScript y cinco rutas reales",
    summary:
      "Symfony y Slim en PHP; Node.js y npm en JS con cinco caminos probados: React + Vite, Angular + Bootstrap, Astro, combinado React + PHP y full-stack React + Express.",
    marker: "con qué construimos las aplicaciones de verdad",
    img: "/images/especiales/setup-programador-web/cap-stack.jpg",
    imgAlt:
      "Bloques modulares en negro, crema, rojo minio y ocre alineados junto a un calibre metálico, un concentrador USB-C y un portaminas sobre papel kraft",
    imgCaption: "piezas que encajan sin pelearse entre sí",
    intro: [
      "Con el sistema, el servidor, la terminal y el editor listos, entramos en materia: los lenguajes, frameworks y arquitecturas con los que levanto proyectos reales todos los días.",
      "En lugar de usar siempre la misma receta para todo, combino dos pilares —PHP en servidor y JavaScript/TypeScript— en cinco rutas concretas según lo que pida cada proyecto: desde webs estáticas ultrarrápidas hasta aplicaciones combinadas o full-stack en local.",
    ],
    subsections: [
      {
        id: "php-symfony-slim",
        title: "Lado servidor en PHP: Symfony y Slim",
        paragraphs: [
          "PHP sigue siendo una herramienta brutal para construir web: es rápido, está en todos los servidores, tiene tipado moderno y un ecosistema maduro. Dependiendo del tamaño de lo que toque hacer, me muevo entre dos opciones muy claras.",
          "Symfony es mi opción cuando el proyecto tiene entidad: paneles de gestión, aplicaciones con usuarios, base de datos relacional con Doctrine, plantillas Twig, formularios y una arquitectura que dentro de dos años vas a seguir entendiendo sin sudar.",
          "Slim es justo lo contrario cuando necesitas ligereza: un microframework directo y muy limpio para montar una API REST, un pequeño backend o un puente hacia un servicio local sin arrastrar ni una capa de más.",
        ],
        links: [
          { label: "Symfony", href: "https://symfony.com/", kind: "web" },
          { label: "Symfony (GitHub)", href: "https://github.com/symfony/symfony", kind: "repo" },
          { label: "Slim Framework", href: "https://www.slimframework.com/", kind: "web" },
          { label: "Slim (GitHub)", href: "https://github.com/slimphp/Slim", kind: "repo" },
        ],
        snippets: [
          {
            title: "Crear un proyecto nuevo con Symfony o con Slim",
            lang: "bash",
            code: `# Nuevo proyecto web completo con Symfony
symfony new mi-proyecto-web --webapp
cd mi-proyecto-web && symfony server:start

# Nueva API ligera con Slim (esqueleto oficial)
composer create-project slim/slim-skeleton mi-api-slim
cd mi-api-slim && composer start`,
          },
        ],
      },
      {
        id: "node-y-npm",
        title: "Entrando en JavaScript: Node.js y npm",
        paragraphs: [
          "Para trabajar con cualquier framework moderno de frontend —y también cuando queremos levantar un servidor propio en JavaScript— necesitamos Node.js y npm. Lo más cómodo en Ubuntu, Mint y Zorin es tirar del repositorio oficial de NodeSource para tener la rama LTS actualizada (en lugar de la versión vieja que suele traer el sistema por defecto). Y si con el tiempo acumulas muchos proyectos y quieres ahorrar disco duro, también puedes activar pnpm con Corepack, porque entiende los mismos package.json.",
        ],
        links: [
          { label: "Node.js", href: "https://nodejs.org/", kind: "web" },
          { label: "npm", href: "https://www.npmjs.com/", kind: "web" },
          { label: "NodeSource", href: "https://github.com/nodesource/distributions", kind: "repo" },
          { label: "pnpm", href: "https://pnpm.io/", kind: "web" },
        ],
        snippets: [
          {
            title: "Instalar Node.js LTS y npm en Ubuntu / Mint / Zorin",
            lang: "bash",
            code: `curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt install -y nodejs

# Comprobar versiones instaladas
node -v && npm -v`,
          },
        ],
      },
      {
        id: "react-tailwind-lucide-vite",
        title: "Ruta 1 · React + Vite + Tailwind CSS + Lucide",
        paragraphs: [
          "Cuando quiero agilidad, control total del diseño y tiempos de compilación instantáneos, mi combinación es React montado sobre Vite, estilos con Tailwind CSS e iconos con Lucide.",
          "Vite arranca el servidor de desarrollo en milisegundos y refresca los cambios al vuelo; Tailwind te quita de encima ir saltando entre archivos CSS gigantes y te deja diseñar directo sobre el componente; y Lucide trae cientos de iconos SVG nítidos y ligeros que encajan con cualquier interfaz.",
        ],
        links: [
          { label: "React", href: "https://react.dev/", kind: "web" },
          { label: "Vite", href: "https://vite.dev/", kind: "web" },
          { label: "Tailwind CSS", href: "https://tailwindcss.com/", kind: "web" },
          { label: "Lucide Icons", href: "https://lucide.dev/", kind: "web" },
        ],
        snippets: [
          {
            title: "Arrancar un proyecto React + Vite + Tailwind + Lucide",
            lang: "bash",
            code: `npm create vite@latest mi-app-react -- --template react-ts
cd mi-app-react
npm install
npm install tailwindcss @tailwindcss/vite lucide-react
npm run dev`,
            note: "Añade el plugin de Tailwind en vite.config.ts e importa @import \"tailwindcss\"; en tu CSS principal siguiendo la guía de tailwindcss.com.",
          },
        ],
      },
      {
        id: "angular-bootstrap",
        title: "Ruta 2 · Angular + Bootstrap + Bootstrap Icons",
        paragraphs: [
          "Cuando el proyecto pide una estructura muy marcada desde el primer día —aplicaciones corporativas, formularios largos, equipos donde todo el mundo debe seguir la misma convención— Angular brilla muchísimo. Trae enrutado, formularios reactivos, cliente HTTP y TypeScript integrados de serie.",
          "Combinado con Bootstrap y Bootstrap Icons tienes una librería de componentes, rejillas y utilidades muy probada que te permite levantar pantallas limpias, ordenadas y funcionales en muy poco tiempo.",
        ],
        links: [
          { label: "Angular", href: "https://angular.dev/", kind: "web" },
          { label: "Bootstrap", href: "https://getbootstrap.com/", kind: "web" },
          { label: "Bootstrap Icons", href: "https://icons.getbootstrap.com/", kind: "web" },
        ],
        snippets: [
          {
            title: "Arrancar un proyecto Angular + Bootstrap + Bootstrap Icons",
            lang: "bash",
            code: `# Instalar la CLI de Angular (o usar npx @angular/cli)
npm install -g @angular/cli

# Crear proyecto e incorporar Bootstrap e iconos
ng new mi-app-angular
cd mi-app-angular
npm install bootstrap bootstrap-icons
ng serve`,
            note: "Después registra los estilos de bootstrap y bootstrap-icons dentro del array styles de angular.json.",
          },
        ],
      },
      {
        id: "ruta-astro",
        title: "Ruta 3 · Astro: webs rápidas de contenido y datos sin peso extra",
        paragraphs: [
          "Mucha gente pregunta si Astro es un framework como React o Angular, o simplemente un generador de páginas estáticas. La respuesta honesta es que sí es un framework web moderno, pero pensado con una filosofía muy distinta: en vez de mandar un paquete enorme de JavaScript al navegador para pintar cada página, Astro genera HTML limpio en el momento de compilar y solo hidrata JavaScript en las pequeñas «islas» interactivas donde realmente hace falta (y si quieres, incluso puedes incrustar componentes de React dentro).",
          "Para webs de contenido, especiales, portfolios o portales de consulta de datos públicos funciona de maravilla porque carga al instante y se aloja prácticamente gratis. Es exactamente lo que uso en mis proyectos públicos alojados en GitHub Pages —como esta misma web de Tuanbyte, Luz Extremadura, Gasolineras Extremadura, Embalses Extremadura o GlucoLuna— y también en mi web personal antoniohorrillo.com, que corre en servidor propio.",
        ],
        bullets: [
          {
            label: "Tuanbyte (tuanbyte.es)",
            text: "Landing del canal y estos especiales: Astro + Tailwind CSS en GitHub Pages, refrescando automáticamente los últimos vídeos de YouTube.",
          },
          {
            label: "Luz Extremadura y Gasolineras Extremadura",
            text: "Portales de consulta de precios diarios (luz y carburantes) compilados en Astro y publicados automáticamente con GitHub Pages.",
          },
          {
            label: "Embalses Extremadura y GlucoLuna",
            text: "Webs temáticas de consulta con datos actualizados de forma programada y enlazadas a subdominios propios.",
          },
          {
            label: "antoniohorrillo.com",
            text: "Mi web personal, también construida con Astro pero desplegada en un servidor propio tradicional.",
          },
        ],
        links: [
          { label: "Astro", href: "https://astro.build/", kind: "web" },
          { label: "Astro (GitHub)", href: "https://github.com/withastro/astro", kind: "repo" },
          { label: "tuanbyte.es", href: "https://tuanbyte.es/", kind: "web" },
          { label: "luzextremadura.es", href: "https://luzextremadura.es/", kind: "web" },
          { label: "gasolinerasextremadura.es", href: "https://gasolinerasextremadura.es/", kind: "web" },
          { label: "embalses.antoniohorrillo.com", href: "https://embalses.antoniohorrillo.com/", kind: "web" },
          { label: "glucoluna.antoniohorrillo.com", href: "https://glucoluna.antoniohorrillo.com/", kind: "web" },
          { label: "antoniohorrillo.com", href: "https://antoniohorrillo.com/", kind: "web" },
        ],
        snippets: [
          {
            title: "Crear un proyecto nuevo con Astro y Tailwind CSS",
            lang: "bash",
            code: `npm create astro@latest mi-web-astro
cd mi-web-astro
npx astro add tailwind
npm run dev

# Compilar los archivos estáticos listos para publicar (carpeta dist/)
npm run build`,
          },
        ],
      },
      {
        id: "ruta-react-php",
        title: "Ruta 4 · Desarrollo combinado: React + PHP (Symfony o Slim)",
        paragraphs: [
          "Esta es probablemente una de las arquitecturas más potentes y prácticas de todo mi día a día: usar PHP (con Symfony o Slim) para la lógica de negocio, la seguridad, la base de datos SQLite o MySQL y la API, y colocar React con Vite, Tailwind y Lucide delante para tener una interfaz moderna y rapidísima.",
          "La aplico en varios proyectos privados reales con perfiles muy distintos: Asentura (gestión local de facturación y consumos con Symfony, SQLite, generación de PDF e IA local), Hooper (editor web de rótulos para vídeo con Symfony, SQLite y WebCodecs), Brody (plataforma interna de apoyo editorial con PHP, SQLite y autenticación JWT) y AudiHOY (panel de seguimiento de audiencias con Slim, SQLite y JWT).",
          "La clave técnica para que no se convierta en un caos es cómo se conectan los dos mundos: el frontal vive en su propia carpeta dentro del proyecto (frontend/ o assets/) y Vite se configura para volcar la compilación final directamente dentro de public/build/ del backend PHP. Desde composer.json definimos un script de compilación (por ejemplo composer build o un hook post-install-cmd) para que, con un solo comando, se instalen dependencias, se compile React y el resultado quede servido directamente por Apache o PHP sin levantar dos servidores en producción.",
          "Esto te da dos formas comodísimas de trabajar: puedes desarrollar el backend y el frontend por separado y juntarlos al compilar, o —como hago cada vez más hoy— trabajar sobre los dos a la vez dentro del mismo repositorio apoyándote en un agente de IA que ve simultáneamente el controlador PHP y el componente React que lo consume.",
        ],
        bullets: [
          {
            label: "Asentura (privado)",
            text: "Symfony + SQLite + Doctrine + generación de PDF en servidor, combinado con frontal en React, Vite, Tailwind y Lucide compilado hacia public/build.",
          },
          {
            label: "Hooper (privado)",
            text: "Editor web de rótulos de vídeo: Symfony + SQLite detrás y una interfaz React + Vite apoyada en la API WebCodecs del navegador.",
          },
          {
            label: "Brody (privado)",
            text: "Plataforma de apoyo y validación editorial: backend PHP + SQLite con autenticación JWT y frontal React compilado vía script de Composer.",
          },
          {
            label: "AudiHOY (privado)",
            text: "Panel de consulta de audiencias: PHP ligero con Slim + SQLite + JWT y frontal en React, Tailwind y Lucide en la carpeta assets/.",
          },
        ],
        snippets: [
          {
            title: "vite.config.ts · Compilar React dentro de public/build y hacer proxy a PHP en desarrollo",
            lang: "typescript",
            code: `import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ command }) => ({
  plugins: [react(), tailwindcss()],
  base: command === "build" ? "/build/" : "/",
  build: {
    outDir: "../public/build",
    emptyOutDir: true,
  },
  server: {
    proxy: {
      "/api": "http://127.0.0.1:8000",
    },
  },
}));`,
          },
          {
            title: "composer.json · Automatizar la compilación del frontal desde PHP",
            lang: "json",
            code: `{
  "scripts": {
    "build:frontend": "cd frontend && npm install && npm run build",
    "post-install-cmd": ["@build:frontend"],
    "post-update-cmd": ["@build:frontend"]
  }
}`,
            note: "Con esto, en desarrollo corres Vite + PHP en paralelo y al desplegar basta con ejecutar composer build:frontend (o composer install) para dejar todo listo dentro de public/.",
          },
        ],
      },
      {
        id: "ruta-react-express",
        title: "Ruta 5 · Full-Stack JavaScript: React (Vite + Tailwind + Lucide) + Express",
        paragraphs: [
          "Cuando una aplicación vive entera en el ecosistema de Node.js —o cuando quieres compartir exactamente los mismos tipos de TypeScript entre el cliente y el servidor sin cambiar de lenguaje— la combinación de React + Vite + Tailwind + Lucide delante y Node.js con Express detrás es limpísima.",
          "Es la arquitectura que utilizo en Nexo, una aplicación privada y muy personal de organización local que corre exclusivamente en mi propio ordenador (127.0.0.1, sin nube y sin telemetría), integrando también modelos de IA locales mediante llama.cpp.",
          "En lugar de tener dos repositorios desconectados, se organiza como un pequeño monorepo con workspaces de npm: apps/api para el servidor Express con TypeScript y base de datos SQLite (por ejemplo con Drizzle ORM), apps/web para la interfaz en React + Vite + Tailwind + Lucide, y packages/shared para los tipos y validaciones comunes. Con un solo npm run dev en la raíz arrancas API y frontend a la vez en consola; y en modo final, el propio servidor Express sirve la compilación estática de React.",
        ],
        links: [
          { label: "Express", href: "https://expressjs.com/", kind: "web" },
          { label: "Express (GitHub)", href: "https://github.com/expressjs/express", kind: "repo" },
          { label: "Drizzle ORM", href: "https://orm.drizzle.team/", kind: "web" },
          { label: "npm Workspaces", href: "https://docs.npmjs.com/cli/using-npm/workspaces", kind: "docs" },
        ],
        snippets: [
          {
            title: "Estructura de monorepo y package.json raíz (React + Express + tipos compartidos)",
            lang: "json",
            code: `// Estructura de carpetas
// mi-app-fullstack/
//   ├── apps/api/          (Node + Express + TypeScript + SQLite)
//   ├── apps/web/          (React + Vite + Tailwind + Lucide)
//   └── packages/shared/   (Tipos y esquemas compartidos)

{
  "private": true,
  "workspaces": ["apps/*", "packages/*"],
  "scripts": {
    "dev": "concurrently -n api,web \\"npm:dev:api\\" \\"npm:dev:web\\"",
    "dev:api": "npm run dev -w @app/api",
    "dev:web": "npm run dev -w @app/web",
    "build": "npm run build -w @app/web",
    "start": "npm run start -w @app/api"
  }
}`,
            note: "Compartir TypeScript entre apps/api y apps/web te evita desajustes de campos: si cambias un tipo en packages/shared, el compilador te avisa al instante en los dos lados.",
          },
        ],
      },
      {
        id: "apoyos-del-stack",
        title: "Tres apoyos que completan el equipo de trabajo",
        paragraphs: [
          "Elijas la ruta que elijas, hay tres piezas transversales que uso en casi todos los proyectos porque ahorran fallos tontos y mucho tiempo:",
        ],
        bullets: [
          {
            label: "Git y GitHub Desktop",
            text: "Git en consola es obligatorio para llevar historial y ramas sin miedo a romper nada. Si te apetece revisar cambios visualmente antes de hacer commit, GitHub Desktop (con su versión Linux de shiftkey) es comodísimo.",
          },
          {
            label: "FileZilla",
            text: "Cuando despliegas un proyecto PHP en un hosting clásico compartido o en un servidor Apache tradicional, un cliente SFTP claro como FileZilla sigue sacándote de muchos apuros.",
          },
          {
            label: "TypeScript, ESLint y Prettier",
            text: "No son burocracia: te avisan de errores antes de abrir el navegador y mantienen el código con un formato limpio sin discusiones.",
          },
          {
            label: "SQLite para herramientas locales",
            text: "Tanto en PHP (Symfony/Slim) como en Express, poder guardar toda la base de datos en un archivo local te permite crear aplicaciones completas y portables sin montar infraestructura extra.",
          },
        ],
        links: [
          { label: "Git", href: "https://git-scm.com/", kind: "web" },
          { label: "GitHub Desktop Linux", href: "https://github.com/shiftkey/desktop", kind: "repo" },
          { label: "FileZilla", href: "https://filezilla-project.org/", kind: "web" },
        ],
      },
    ],
    table: {
      title: "Resumen rápido de las cinco rutas",
      desc: "Qué arquitectura elijo según el tipo de proyecto que voy a levantar.",
      columns: [
        { label: "Ruta / Escenario", key: "necesidad" },
        { label: "Stack elegido", key: "herramienta" },
        { label: "Por qué encaja", key: "motivo" },
      ],
      rows: [
        {
          necesidad: "Ruta 1 · Frontend ágil a medida",
          herramienta: "React + Vite + Tailwind + Lucide",
          motivo: "Compilación instantánea, libertad visual total e iconos SVG ligeros.",
        },
        {
          necesidad: "Ruta 2 · App estructurada / gestión",
          herramienta: "Angular + Bootstrap + Bootstrap Icons",
          motivo: "Convenciones claras desde el minuto uno, TypeScript estricto y componentes probados.",
        },
        {
          necesidad: "Ruta 3 · Web de contenido o datos",
          herramienta: "Astro + Tailwind CSS",
          motivo: "HTML estático rapidísimo (tuanbyte.es, luzextremadura.es, gasolinerasextremadura.es, antoniohorrillo.com…).",
        },
        {
          necesidad: "Ruta 4 · App combinada PHP + React",
          herramienta: "Symfony o Slim + React en public/build",
          motivo: "Potencia y sencillez de despliegue de PHP con interfaz moderna React (Asentura, Hooper, Brody, AudiHOY).",
        },
        {
          necesidad: "Ruta 5 · Full-Stack JS en monorepo",
          herramienta: "Express + SQLite + React + Vite + Tailwind",
          motivo: "Un solo lenguaje y tipos TypeScript compartidos de punta a punta (Nexo).",
        },
      ],
    },
    video: {
      status: "upcoming",
      title: "Mis cinco rutas reales de desarrollo web: PHP, React, Angular, Astro y Express",
      note: "próximamente en el canal.",
    },
  },

  {
    n: 6,
    id: "despliegue-y-publicacion",
    shortTitle: "Despliegue y VPS",
    title: "Despliegue: GitHub Pages con Actions, hostings compartidos y VPS propios",
    summary:
      "Cómo pasan los proyectos de tu ordenador a internet: webs en Astro automatizadas con GitHub Actions y dominio propio, hostings PHP clásicos y servidores VPS como Oracle Cloud.",
    marker: "sacar el proyecto de tu ordenador sin arruinarte",
    img: "/images/especiales/setup-programador-web/cap-despliegue.jpg",
    imgAlt:
      "Switch de red negro mate sobre papel kraft junto a dos cables Ethernet enrollados, un candado de latón, un disco SSD externo y un bolígrafo técnico",
    imgCaption: "publicación, automatización, dominios y servidor propio",
    intro: [
      "Programar en local está muy bien, pero el trabajo se termina cuando el proyecto vive en internet, carga con HTTPS y se mantiene sin que tengas que estar encima todos los días.",
      "Aquí tampoco hace falta pagar un servidor gigante para todo. Dependiendo de cómo esté hecha la aplicación, elijo entre tres escalones muy claros: GitHub Pages automatizado, hosting compartido clásico o un VPS propio.",
    ],
    subsections: [
      {
        id: "github-pages-actions",
        title: "GitHub Pages + GitHub Actions programados + dominios propios",
        paragraphs: [
          "Para las webs construidas en Astro que no necesitan base de datos en tiempo real, GitHub Pages es imbatible: alojamiento gratuito, rápido, con HTTPS automático y conectado directamente a tu repositorio de Git.",
          "El truco que lo convierte en algo mucho más potente que una «web fija» es combinarlo con GitHub Actions y tareas programadas (cron). En proyectos como tuanbyte.es, luzextremadura.es, gasolinerasextremadura.es, embalses.antoniohorrillo.com o glucoluna.antoniohorrillo.com, un workflow automático se despierta a la hora programada (una vez al día, dos veces al día o una vez por semana), descarga los datos actualizados, vuelve a compilar el proyecto con Astro y despliega la nueva versión sin que yo tenga que tocar un botón.",
          "Y para que no lleve la dirección genérica de GitHub, basta con dejar un archivo public/CNAME con tu dominio propio (por ejemplo tuanbyte.es o embalses.antoniohorrillo.com), apuntar los registros DNS en tu proveedor de dominios y activar el certificado HTTPS automático en los ajustes del repositorio.",
        ],
        links: [
          { label: "GitHub Pages Docs", href: "https://docs.github.com/es/pages", kind: "docs" },
          { label: "GitHub Actions Docs", href: "https://docs.github.com/es/actions", kind: "docs" },
          { label: "Dominios en GitHub Pages", href: "https://docs.github.com/es/pages/configuring-a-custom-domain-for-your-github-pages-site", kind: "docs" },
        ],
        snippets: [
          {
            title: ".github/workflows/deploy.yml · Compilar y desplegar Astro cada día con cron",
            lang: "yaml",
            code: `name: Deploy a GitHub Pages

on:
  push:
    branches: [main]
  schedule:
    # Ejecuta la compilación automática todos los días (hora UTC)
    - cron: "36 0 * * *"
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    steps:
      - uses: actions/deploy-pages@v4`,
            note: "Añade un archivo public/CNAME con tu dominio en una sola línea (ejemplo: luzextremadura.es) para que GitHub Pages mantenga siempre tu dominio propio en cada despliegue.",
          },
        ],
      },
      {
        id: "hostings-compartidos",
        title: "Hostings compartidos clásicos (Apache + PHP + MySQL)",
        paragraphs: [
          "Aunque hoy todo el mundo hable de contenedores y nubes complejas, un buen hosting compartido con Apache, PHP y MySQL sigue siendo una solución estupenda y barata para la mayoría de proyectos web pequeños y medianos: aplicaciones en Symfony o Slim, proyectos combinados React + PHP cuyo frontal ya compilamos en public/build/, o webs personales en Astro como antoniohorrillo.com.",
          "No tienes que preocuparte de parchear el sistema operativo ni de configurar cortafuegos. Solo tienes que cuidar cuatro reglas básicas al subir: compilar antes el frontal en local, apuntar la carpeta pública del dominio a public/, no subir nunca carpetas pesadas innecesarias como node_modules ni tu archivo .env de pruebas, y transferir siempre por SFTP (con FileZilla o rsync sobre SSH).",
        ],
      },
      {
        id: "servidores-vps-oracle",
        title: "Servidores VPS propios (como Oracle Cloud) · El caso de TuanSocial",
        paragraphs: [
          "Llega un punto en el que ni GitHub Pages ni un hosting compartido llegan: cuando tu aplicación necesita ejecutar procesos propios en segundo plano, correr un servidor Node/Express persistente, procesar ficheros multimedia pesados, programar tareas cron sin límites artificiales o gestionar integraciones de APIs con callbacks y credenciales controladas por ti.",
          "Ahí es donde entra un servidor VPS propio con Ubuntu Server: es un Linux entero a tu disposición donde tú mandas sobre Apache o Nginx, la versión exacta de PHP o Node, los certificados SSL gratuitos con Let's Encrypt y el almacenamiento.",
          "Además de proveedores clásicos económicos, merece mucho la pena conocer el plan Always Free de Oracle Cloud: ofrece máquinas virtuales (incluyendo instancias ARM muy capaces) sin cuota mensual fija que dan de sobra para proyectos propios serios. Es precisamente el destino pensado para TuanSocial —la aplicación en PHP con Slim, SQLite y React que creé para distribuir los vídeos de YouTube del canal por el resto de redes—, un ejemplo perfecto de proyecto que agradece tener su propio VPS limpio y bajo tu control.",
        ],
        links: [
          { label: "Oracle Cloud Free Tier", href: "https://www.oracle.com/es/cloud/free/", kind: "web" },
          { label: "Ubuntu Server", href: "https://ubuntu.com/download/server", kind: "web" },
          { label: "Certbot (Let's Encrypt)", href: "https://certbot.eff.org/", kind: "web" },
        ],
        snippets: [
          {
            title: "Base mínima al estrenar un VPS con Ubuntu Server (cortafuegos y HTTPS)",
            lang: "bash",
            code: `# 1. Actualizar sistema y cerrar todo salvo SSH, HTTP y HTTPS
sudo apt update && sudo apt upgrade -y
sudo ufw allow OpenSSH
sudo ufw allow "Apache Full"
sudo ufw enable

# 2. Certificado HTTPS gratuito y autorenovable con Let's Encrypt
sudo apt install -y certbot python3-certbot-apache
sudo certbot --apache -d tu-dominio.es`,
            note: "Con esto dejas el cortafuegos UFW activo y HTTPS renovándose solo cada pocos meses mediante el temporizador de systemd de Certbot.",
          },
        ],
      },
    ],
    table: {
      title: "¿Dónde subir cada proyecto?",
      desc: "Regla rápida para elegir plataforma sin pagar de más ni quedarte corto.",
      columns: [
        { label: "Opción", key: "opcion" },
        { label: "Ideal para", key: "ideal" },
        { label: "Coste y mantenimiento", key: "coste" },
      ],
      rows: [
        {
          opcion: "GitHub Pages + Actions",
          ideal: "Webs en Astro, landings y portales de datos que se actualizan con cron.",
          coste: "Gratis (solo pagas el dominio). Mantenimiento casi cero.",
        },
        {
          opcion: "Hosting compartido (Apache/PHP)",
          ideal: "Apps PHP (Symfony/Slim), proyectos React + PHP compilados y webs corporativas.",
          coste: "Bajo coste anual. Sin administrar el sistema operativo.",
        },
        {
          opcion: "VPS propio (Oracle Cloud u otros)",
          ideal: "Apps con procesos propios, Node/Express, multimedia, cron o integraciones como TuanSocial.",
          coste: "Desde gratis (plan Always Free) hasta pocos euros al mes. Requiere cuidar seguridad y actualizaciones.",
        },
      ],
    },
    video: {
      status: "upcoming",
      title: "Despliegue real: GitHub Pages con Actions, hosting compartido y VPS en Oracle Cloud",
      note: "próximamente en el canal.",
    },
  },

  {
    n: 7,
    id: "inteligencia-artificial",
    shortTitle: "Inteligencia Artificial",
    title: "Inteligencia Artificial: cómo ha cambiado el día a día del programador",
    summary:
      "Un capítulo entero para la IA: el mapa de modelos sin casarnos con versiones, Gemini en consola, Antigravity, OpenCode e IA local con llama.cpp en una gráfica de 8 GB.",
    marker: "el cambio más grande que he vivido programando",
    img: "/images/especiales/setup-programador-web/cap-ia.jpg",
    imgAlt:
      "Tarjeta gráfica negra mate de doble ventilador con caloductos de cobre sobre papel kraft junto a un cable PCIe, pasta térmica y destornillador de precisión",
    imgCaption: "hardware doméstico · una gráfica de 8 GB ya mueve IA local útil",
    intro: [
      "Este punto merece un capítulo para él solo, porque mentiría si dijera que la inteligencia artificial es «una herramienta más». Para alguien que lleva años picando código, buscando fallos en foros y escribiendo una y otra vez las mismas estructuras, la IA nos ha cambiado la jornada de trabajo de arriba abajo.",
      "No sustituye saber programar —si no entiendes qué hace un controlador, una consulta SQL o un estado en React, la IA puede meterte en un buen lío sin que te des cuenta—. Pero cuando tienes criterio, te quita de encima las horas pesadas de código repetitivo, te ayuda a desatascar errores en minutos y te permite sacar adelante proyectos que antes dejabas en un cajón por falta de tiempo.",
    ],
    subsections: [
      {
        id: "panorama-modelos",
        title: "Los grandes modelos hoy (sin casarnos con versiones)",
        paragraphs: [
          "Este mundo cambia cada pocas semanas, así que aquí no vamos a poner números de versión que se queden viejos en dos meses. Lo útil es conocer las familias principales y qué te aporta cada una:",
        ],
        bullets: [
          {
            label: "Gemini (Google)",
            text: "Muy capaz para trabajar con proyectos grandes y ventanas de contexto amplias; es el que más utilizo yo en mi flujo diario desde consola.",
          },
          {
            label: "Claude (Anthropic)",
            text: "Destaca especialmente escribiendo y refactorizando código limpio y manteniendo la coherencia cuando le pides cambios delicados.",
          },
          {
            label: "OpenAI",
            text: "Una de las referencias más veteranas y versátiles, con ecosistemas y formatos de API que se han convertido en el estándar de facto que casi todas las demás herramientas imitan.",
          },
          {
            label: "Modelos chinos (Qwen, DeepSeek y familia)",
            text: "Han dado un golpe enorme sobre la mesa. Muchos publican pesos abiertos de altísima calidad en programación, lo que permite usarlos tanto en la nube a muy bajo coste como directamente en tu propio ordenador.",
          },
        ],
        links: [
          { label: "Gemini", href: "https://gemini.google.com/", kind: "web" },
          { label: "Claude", href: "https://claude.ai/", kind: "web" },
          { label: "OpenAI", href: "https://openai.com/", kind: "web" },
          { label: "Qwen", href: "https://qwenlm.github.io/", kind: "web" },
          { label: "DeepSeek", href: "https://www.deepseek.com/", kind: "web" },
        ],
      },
      {
        id: "gemini-antigravity-opencode",
        title: "Cómo trabajamos nosotros: consola, Antigravity y OpenCode",
        paragraphs: [
          "Copiar y pegar trozos de código desde el navegador se queda corto enseguida. El salto real llega cuando trabajas con la IA directamente dentro de tu proyecto, leyendo tus archivos, entendiendo tu estructura y ejecutando comandos contigo delante.",
          "En mi día a día trabajo con Gemini desde la consola, y merece mención especial el ecosistema de Antigravity —tanto su CLI como el IDE de Antigravity—, que te permite colaborar con el modelo sobre el repositorio completo sin estar saltando de ventana en ventana.",
          "La otra herramienta fundamental en mi mesa es OpenCode: un agente abierto para terminal con el que puedes conectar distintos proveedores y modelos según el momento. Funciona genial en Linux y además tiene ejecutable portable para Windows, así que también viaja dentro de nuestra carpeta C:\\Dev\\opencode.",
        ],
        links: [
          { label: "Antigravity", href: "https://antigravity.google/", kind: "web" },
          { label: "Gemini CLI", href: "https://github.com/google-gemini/gemini-cli", kind: "repo" },
          { label: "OpenCode", href: "https://opencode.ai/", kind: "web" },
          { label: "OpenCode (GitHub)", href: "https://github.com/anomalyco/opencode", kind: "repo" },
        ],
        snippets: [
          {
            title: "Instalar OpenCode y Gemini CLI en Linux",
            lang: "bash",
            code: `# Instalar OpenCode (script oficial para Linux)
curl -fsSL https://opencode.ai/install | bash

# O instalar Gemini CLI vía npm
npm install -g @google/gemini-cli

# Dentro de la carpeta de tu proyecto, basta con lanzar:
opencode`,
            note: "En Windows portable basta con dejar opencode.exe en C:\\Dev\\opencode (ya añadido al PATH) y abrirlo desde Cmder o la terminal de VS Code.",
          },
        ],
      },
      {
        id: "ia-local-llamacpp",
        title: "IA en local con llama.cpp y una gráfica de 8 GB",
        paragraphs: [
          "No todo tiene que pasar por servidores externos ni pagar suscripciones por cada petición. Con llama.cpp puedes ejecutar modelos modernos directamente en tu ordenador con un consumo sorprendentemente contenido y privacidad total.",
          "Con una tarjeta gráfica doméstica de 8 GB de VRAM (por ejemplo una AMD RX 6600 acelerada con ROCm o Vulkan, o cualquier NVIDIA equivalente con CUDA), hoy puedes mover con soltura modelos en formato GGUF de familias como Gemma o Qwen. Responden rápido en local y van sobrados para clasificar textos, generar resúmenes, extraer datos estructurados o responder consultas dentro de tus propias aplicaciones.",
          "Lo mejor de llama.cpp es su comando llama-server: levanta un servidor HTTP local en tu máquina con una API compatible con el estándar de OpenAI. Eso significa que cualquier aplicación web que escribas en PHP o JavaScript puede hablar con tu IA local en diez líneas de código.",
        ],
        links: [
          { label: "llama.cpp (GitHub)", href: "https://github.com/ggml-org/llama.cpp", kind: "repo" },
          { label: "Gemma (Google)", href: "https://ai.google.dev/gemma", kind: "web" },
          { label: "Modelos GGUF en Hugging Face", href: "https://huggingface.co/models?library=gguf", kind: "web" },
        ],
        snippets: [
          {
            title: "Levantar un modelo local (Gemma o Qwen) con llama-server en 8 GB de VRAM",
            lang: "bash",
            code: `# Arrancar el servidor local cargando las capas en la GPU (-ngl 99)
# Solo escucha en tu propio equipo (127.0.0.1:8080)
llama-server \\
  -m ~/modelos/gemma-o-qwen-q4_k_m.gguf \\
  --host 127.0.0.1 \\
  --port 8080 \\
  -c 8192 \\
  -ngl 99`,
            note: "Las cuantizaciones Q4_K_M de modelos de tamaño compacto caben holgadamente en 8 GB de VRAM dejando sitio libre para el contexto y el escritorio.",
          },
        ],
      },
      {
        id: "ponerlo-en-practica",
        title: "Poniéndolo todo en práctica: integrar la IA local en tus apps web",
        paragraphs: [
          "Aquí es donde se cierra el círculo de todo lo que hemos montado en estos capítulos: tienes tu Linux (o tu carpeta C:\\Dev\\ en Windows), tu Apache con PHP o tu frontend en React/Angular/Express, tu base de datos MySQL o SQLite, y ahora un servidor llama.cpp corriendo en local.",
          "Desde tu backend en Symfony, Slim o Express —o directamente desde una app local en React o Angular— solo tienes que lanzar una petición POST normal y corriente contra http://127.0.0.1:8080/v1/chat/completions. Sin claves de pago, sin límites diarios y sin sacar datos sensibles de tu máquina.",
        ],
        snippets: [
          {
            title: "Ejemplo en JavaScript (React / Angular / Node) contra llama-server local",
            lang: "javascript",
            code: `const res = await fetch("http://127.0.0.1:8080/v1/chat/completions", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    model: "local-model",
    temperature: 0.2,
    messages: [
      { role: "system", content: "Responde de forma breve y clara en español." },
      { role: "user", content: "Resume en tres puntos las incidencias de esta semana." }
    ]
  })
});

const data = await res.json();
console.log(data.choices[0].message.content);`,
          },
          {
            title: "Ejemplo en PHP (Symfony / Slim / PHP puro) contra llama-server local",
            lang: "php",
            code: `<?php
$payload = json_encode([
    'model' => 'local-model',
    'temperature' => 0.2,
    'messages' => [
        ['role' => 'system', 'content' => 'Devuelve solo un resumen breve en español.'],
        ['role' => 'user', 'content' => $textoDelUsuario],
    ],
]);

$ch = curl_init('http://127.0.0.1:8080/v1/chat/completions');
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
    CURLOPT_POSTFIELDS => $payload,
]);

$respuesta = json_decode(curl_exec($ch), true);
curl_close($ch);

echo $respuesta['choices'][0]['message']['content'] ?? '';`,
            note: "En Symfony puedes hacer exactamente esta misma llamada con el componente Symfony HttpClient en lugar de curl.",
          },
        ],
        callout: {
          title: "Regla personal para trabajar bien con IA",
          text: "Pídele cosas concretas, dale contexto real de tu proyecto y revisa siempre el código antes de darlo por bueno. La IA multiplica tu velocidad, pero la responsabilidad de que la aplicación sea segura y mantenible sigue siendo tuya.",
        },
      },
    ],
    video: {
      status: "upcoming",
      title: "IA para programadores: Gemini en consola, OpenCode y llama.cpp en local con gráfica de 8 GB",
      note: "próximamente en el canal.",
    },
  },
];

export const videosResumen: { seccion: string; video: VideoRef }[] = [
  {
    seccion: "Capítulos 1 y 2 · Linux, Apache, PHP, MySQL y Node.js",
    video: VIDEO_ZORIN_DEV,
  },
  {
    seccion: "Capítulo 1 · Entorno Windows portable en C:\\Dev\\",
    video: {
      status: "upcoming",
      title: "Cómo monto mi entorno web portable en Windows sin WSL (carpeta C:\\Dev\\)",
    },
  },
  {
    seccion: "Capítulos 3 y 4 · Terminales (Ghostty / Warp) y VS Code",
    video: {
      status: "upcoming",
      title: "Terminales en Linux y configuración limpia de Visual Studio Code",
    },
  },
  {
    seccion: "Capítulo 5 · Stack PHP, JS, Astro, React + PHP y Express",
    video: {
      status: "upcoming",
      title: "Mis cinco rutas reales: Symfony, Slim, React, Angular, Astro y Express",
    },
  },
  {
    seccion: "Capítulo 6 · Despliegue: GitHub Pages, hosting y VPS Oracle Cloud",
    video: {
      status: "upcoming",
      title: "Cómo publico mis proyectos: GitHub Pages con Actions, hosting clásico y VPS propio",
    },
  },
  {
    seccion: "Capítulo 7 · Inteligencia Artificial en consola y en local",
    video: {
      status: "upcoming",
      title: "Cómo uso la IA programando: Gemini, Antigravity, OpenCode y llama.cpp en 8 GB de VRAM",
    },
  },
];

export const tablaDirectoriosPortable: QuickTable = {
  title: "Mapa de mi carpeta portable C:\\Dev\\ en Windows",
  desc: "Solo las carpetas útiles para desarrollo web y su papel dentro del entorno portable.",
  columns: [
    { label: "Carpeta", key: "carpeta", mono: true },
    { label: "Qué contiene", key: "contenido" },
    { label: "¿Va al PATH?", key: "path", mono: true },
  ],
  rows: [
    { carpeta: "C:\\Dev\\apache", contenido: "Servidor Apache HTTP para proyectos PHP locales", path: "bin/" },
    { carpeta: "C:\\Dev\\php + php_ini_files", contenido: "Binario de PHP y configuraciones php.ini por versión", path: "Sí" },
    { carpeta: "C:\\Dev\\mysql8", contenido: "MySQL portable con my.ini, start_mysql.bat y mysql_client.bat", path: "bin/" },
    { carpeta: "C:\\Dev\\composer", contenido: "composer2.phar y composer.bat para lanzarlo desde cualquier carpeta", path: "Sí" },
    { carpeta: "C:\\Dev\\symfony", contenido: "Ejecutable oficial de Symfony CLI", path: "Sí" },
    { carpeta: "C:\\Dev\\nodejs", contenido: "Node.js LTS, npm, pnpm y Angular CLI (ng)", path: "Sí" },
    { carpeta: "C:\\Dev\\git", contenido: "PortableGit para control de versiones en terminal", path: "cmd/" },
    { carpeta: "C:\\Dev\\cmder", contenido: "Terminal portable con pestañas y utilidades Unix", path: "Opcional" },
    { carpeta: "C:\\Dev\\vscode", contenido: "Visual Studio Code en modo portable (con carpeta data)", path: "Opcional" },
    { carpeta: "C:\\Dev\\opencode", contenido: "Agentes de IA en consola (opencode.exe)", path: "Sí" },
    { carpeta: "C:\\Dev\\filezilla y putty", contenido: "Cliente SFTP y SSH para acceder a servidores", path: "No" },
  ],
};
