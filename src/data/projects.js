// src/data/projects.js
// Proyectos, en los dos idiomas. Orden = orden en la web.
// Los textos marcados [PROVISIONAL] son borradores con datos reales: Álvaro los reescribe con su voz.
// Confidencialidad: nada de IPs, puertos, subdominios, qué está expuesto, nombres de clientes ni cifras internas.
//
// Campos:
//   id, context (professional|personal|academic), status (done|inProgress), featured
//   title, summary: {es, en}
//   tags: claves "tag.*" de src/i18n/ui.js
//   image, imageAlt: opcionales
//   links: [{ label: {es,en}, url }]
//   caseStudy: opcional { problem, did: [ ... ], result } → genera /projects/<id>/

export const projects = [
  {
    id: "cra-image-signing",
    short: "CRA",
    context: "professional",
    status: "done",
    featured: true,
    title: {
      es: "Cumplimiento del CRA (UE) — Releases de Docker firmadas",
      en: "EU CRA Compliance — Signed Docker Releases",
    },
    summary: {
      es: "Trabajo de blue team durante mis prácticas en AmplifySoft: preparación de releases de contenedores para el Cyber Resilience Act de la UE. Imágenes Docker multi-arquitectura (ARM64/x64) firmadas con cosign en GitHub Actions, más un repositorio público de seguridad para distribuir claves y verificar firmas.",
      en: "Blue-team work during my internship at AmplifySoft: preparing container releases for the EU Cyber Resilience Act. Multi-arch (ARM64/x64) Docker images signed with cosign in GitHub Actions, plus a public security repository for key distribution and signature verification.",
    },
    tags: ["tag.security", "tag.blueTeam", "tag.cra", "tag.docker", "tag.githubActions", "tag.supplyChain"],
    image: "/projects/cra.webp",
    imageAlt: {
      es: "Banner oficial del Cyber Resilience Act de la UE: un escudo con una marca de verificación y el lema “for safer & more secure digital products”",
      en: "Official EU Cyber Resilience Act banner: a shield with a checkmark and the tagline “for safer & more secure digital products”",
    },
    links: [],
    caseStudy: {
      problem: {
        es: "El Cyber Resilience Act obliga a quien vende software en la UE a poder demostrar de dónde sale lo que entrega y a gestionar sus vulnerabilidades. Para las imágenes Docker del producto, eso significa firmarlas y llevar un inventario de sus componentes.",
        en: "The Cyber Resilience Act requires anyone selling software in the EU to prove where what they ship comes from and to manage its vulnerabilities. For the product's Docker images, that means signing them and keeping an inventory of their components.",
      },
      did: [
        {
          es: "Firma de las imágenes Docker con cosign en CI, para x86 y ARM64, y verificación obligatoria en el instalador on-premise, con gestión y rotación de las claves públicas.",
          en: "Signed the Docker images with cosign in CI, for x86 and ARM64, and made verification mandatory in the on-premise installer, with public key management and rotation.",
        },
        {
          es: "SBOM automatizado y escaneo diario de vulnerabilidades en los repositorios con GitHub Actions, con un informe central y alertas al equipo para los hallazgos críticos.",
          en: "Automated SBOMs and daily vulnerability scans across the repositories with GitHub Actions, with a central report and team alerts for critical findings.",
        },
        {
          es: "Controles antes del push y en CI: bloqueo de dependencias vulnerables con arreglo disponible y análisis estático con Semgrep, documentados para el equipo.",
          en: "Pre-push and CI checks: blocking vulnerable dependencies that have a fix available, and static analysis with Semgrep, documented for the team.",
        },
      ],
      result: {
        es: "Cada imagen publicada se puede verificar antes de instalarla, y el equipo se entera de las vulnerabilidades críticas sin buscarlas a mano.",
        en: "Every published image can be verified before it is installed, and the team hears about critical vulnerabilities without hunting for them.",
      },
    },
  },
  {
    id: "homelab",
    short: "Homelab",
    context: "personal",
    status: "inProgress",
    featured: true,
    title: {
      es: "Homelab en un NAS QNAP",
      en: "Homelab on a QNAP NAS",
    },
    summary: {
      es: "Un NAS que da servicio a casa las 24 horas: RAID 1, servicios en Docker detrás de un proxy inverso con HTTPS, DNS con bloqueo para toda la red, copias versionadas e instantáneas diarias, y una API firmada para manejarlo desde el iPhone.",
      en: "A NAS that serves the house around the clock: RAID 1, Docker services behind an HTTPS reverse proxy, network-wide DNS blocking, daily versioned backups and snapshots, and a signed API to run it from my iPhone.",
    },
    tags: ["tag.homelab", "tag.qnap", "tag.docker", "tag.linux", "tag.caddy", "tag.backups", "tag.api", "tag.python"],
    links: [],
    caseStudy: {
      problem: {
        es: "Un NAS familiar que había crecido a base de parches: servicios caídos, un volumen dañado, el panel de administración publicado en internet y ninguna copia fuera del RAID.",
        en: "A family NAS that had grown by patching: dead services, a damaged volume, the admin panel published to the internet and no backup outside the RAID.",
      },
      did: [
        {
          es: "Auditoría completa y plan de acción, incluida la recuperación de datos de un volumen dañado con PhotoRec.",
          en: "A full audit and action plan, including data recovery from a damaged volume with PhotoRec.",
        },
        {
          es: "Copias diarias versionadas a un disco aparte, instantáneas con retención, pruebas SMART programadas y avisos al móvil.",
          en: "Daily versioned backups to a separate disk, snapshots with retention, scheduled SMART tests and alerts to my phone.",
        },
        {
          es: "Servicios en Docker detrás de un proxy inverso con certificados automáticos; el panel del NAS dejó de estar publicado.",
          en: "Docker services behind a reverse proxy with automatic certificates; the NAS admin panel is no longer published.",
        },
        {
          es: "Una API para el iPhone con peticiones firmadas (HMAC), claves de lectura y de acción separadas, protección contra repeticiones y un único contenedor con acceso a Docker, sin red.",
          en: "An iPhone API with signed requests (HMAC), separate read and action keys, replay protection and a single network-less container with Docker access.",
        },
        {
          es: "Toda la configuración en git, con un hook que detiene el commit si una línea parece un secreto.",
          en: "All configuration in git, with a hook that stops the commit if a line looks like a secret.",
        },
      ],
      result: {
        es: "El NAS funciona 24 horas, se maneja desde el móvil sin abrir puertos de administración y cada cambio queda registrado.",
        en: "The NAS runs around the clock, I manage it from my phone without opening admin ports, and every change is on record.",
      },
    },
  },
  {
    id: "fin",
    short: "fin",
    context: "personal",
    status: "inProgress",
    featured: true,
    title: {
      es: "fin: finanzas personales autoalojadas",
      en: "fin: self-hosted personal finance",
    },
    summary: {
      es: "Sigue mercados y noticias y tiene un broker de práctica con dinero ficticio. Solo un contenedor sale a internet; la API vive en una red interna y cada dispositivo firma sus peticiones.",
      en: "It follows markets and news and includes a practice broker with play money. Only one container reaches the internet; the API lives on an internal network and every device signs its requests.",
    },
    tags: ["tag.finance", "tag.python", "tag.docker", "tag.api", "tag.security", "tag.selfHosted"],
    links: [],
    caseStudy: {
      problem: {
        es: "Quería estar al día de los mercados y practicar inversión sin arriesgar dinero real, sin depender de apps de terceros con mis datos.",
        en: "I wanted to keep up with the markets and practise investing without risking real money, and without third-party apps holding my data.",
      },
      did: [
        {
          es: "Un colector de cotizaciones y noticias, que es el único contenedor con salida a internet.",
          en: "A quotes and news collector, the only container with internet access.",
        },
        {
          es: "Un broker de práctica sin red, con su propio motor de órdenes.",
          en: "A network-less practice broker with its own order engine.",
        },
        {
          es: "Una API en una red interna, publicada solo a través del proxy y con firma HMAC por dispositivo; widgets del iPhone como cliente.",
          en: "An API on an internal network, published only through the proxy with per-device HMAC signatures; iPhone widgets as the client.",
        },
      ],
      result: {
        es: "Cotizaciones y noticias filtradas en el móvil, y un sitio donde practicar estrategias sin dinero real.",
        en: "Quotes and filtered news on my phone, and a place to practise strategies without real money.",
      },
    },
  },
  {
    id: "car-screen",
    short: "Car screen",
    context: "personal",
    status: "done",
    featured: true,
    title: {
      es: "Car screen",
      en: "Car screen",
    },
    summary: {
      es: "Una pantalla de inicio propia para la pantalla Android del coche: portada y letra sincronizada de lo que suena por Bluetooth. El NAS prepara cada noche portadas y letras, y la app se las baja sola.",
      en: "A custom home screen for my car's Android head unit: cover art and synced lyrics for whatever plays over Bluetooth. The NAS prepares covers and lyrics every night and the app downloads them on its own.",
    },
    tags: ["tag.android", "tag.kotlin", "tag.python", "tag.docker", "tag.selfHosted"],
    links: [],
    caseStudy: {
      problem: {
        es: "La pantalla del coche solo enseñaba el título de la canción, iba lenta y venía con un Android antiguo disfrazado de uno nuevo, sin root.",
        en: "The car's screen only showed the song title, ran slowly and shipped an old Android disguised as a newer one, with no root.",
      },
      did: [
        {
          es: "Una app en Kotlin que hace de pantalla de inicio, con portada, letra sincronizada y controles.",
          en: "A Kotlin app that works as the home screen, with cover art, synced lyrics and controls.",
        },
        {
          es: "En el NAS, una tarea nocturna en Python prepara portadas y letras, y la app las descarga por HTTPS con clave.",
          en: "On the NAS, a nightly Python job prepares covers and lyrics, and the app downloads them over HTTPS with a key.",
        },
        {
          es: "Compilación reproducible en contenedores y reglas estrictas: nada de flashear ni rootear, y desactivar antes que borrar.",
          en: "Reproducible builds in containers and strict rules: no flashing or rooting, and disable rather than delete.",
        },
      ],
      result: {
        es: "La app está en el coche desde noviembre de 2026 y se actualiza sola.",
        en: "The app has been in the car since November 2026 and updates itself.",
      },
    },
  },
  {
    id: "takt",
    short: "TAKT",
    context: "academic",
    status: "inProgress",
    featured: false,
    title: {
      es: "TAKT — Videojuego VR para Meta Quest 2",
      en: "TAKT — VR Game for Meta Quest 2",
    },
    summary: {
      es: "Mi proyecto individual de 2.º de DAM: un juego de realidad virtual en el que mantienes en marcha una línea de manipulados y reparas las averías con las manos. Hecho en Unreal Engine con C++ y Blueprints.",
      en: "My individual second-year DAM project: a virtual reality game where you keep a packing line running and repair breakdowns with your own hands. Built in Unreal Engine with C++ and Blueprints.",
    },
    tags: ["tag.vr", "tag.unreal", "tag.cpp", "tag.git"],
    links: [{ label: { es: "Ver el código en GitHub", en: "See the code on GitHub" }, url: "https://github.com/alvsheeesh/PROJ" }],
    caseStudy: {
      problem: {
        es: "Quería un proyecto de un año que me obligara a aprender una tecnología desde cero y a organizarme solo. La idea del juego: la tranquilidad después de la tormenta, cuando la línea se atasca y consigues que todo vuelva a ir fino.",
        en: "I wanted a year-long project that would make me learn a technology from scratch and organise my own work. The idea of the game: the calm after the storm, when the line jams and you get everything running smoothly again.",
      },
      did: [
        {
          es: "Un prototipo jugable con las gafas conectadas al PC: coger productos y dejarlos en la cinta, marcador de puntos y averías al azar que se reparan con una palanca.",
          en: "A playable prototype with the headset connected to a PC: picking up products and placing them on the belt, a scoreboard and random breakdowns you fix with a lever.",
        },
        {
          es: "Una rama y un pull request por cada tarea de Jira, y las decisiones técnicas documentadas en el repositorio.",
          en: "One branch and one pull request per Jira task, with technical decisions documented in the repository.",
        },
      ],
      result: {
        es: "Prototipo entregado en noviembre de 2026. Lo siguiente es la versión alfa, que tiene que funcionar en las gafas sin cable.",
        en: "Prototype delivered in November 2026. Next is the alpha, which has to run on the headset without a cable.",
      },
    },
  },
  {
    id: "metso-ai-agent",
    short: "Metso",
    context: "personal",
    status: "inProgress",
    featured: false,
    title: {
      es: "Metso — Agente de IA autoalojado en un NAS",
      en: "Metso — Self-Hosted AI Agent on a NAS",
    },
    summary: {
      es: "Empezó como un agente sobre Hermes Agent con Telegram. Ahora lo estoy rehaciendo como mi asistente personal: memoria, tareas y proyectos, sin APIs de pago y pensado para un modelo local.",
      en: "It started as an agent built on Hermes Agent with Telegram. I'm now rebuilding it as my personal assistant: memory, tasks and projects, with no paid APIs and designed for a local model.",
    },
    tags: ["tag.ai", "tag.selfHosted", "tag.homelab", "tag.python"],
    image: "/projects/hermes.webp",
    imageAlt: {
      es: "Captura del panel de Hermes Agent mostrando los logros, con insignias desbloqueadas y descubiertas",
      en: "Screenshot of the Hermes Agent dashboard showing the achievements panel, with unlocked and discovered badges",
    },
    links: [],
  },
  {
    id: "adguard-tailscale-dns",
    short: "AdGuard",
    context: "personal",
    status: "done",
    featured: false,
    title: {
      es: "Bloqueo de anuncios a nivel de red — AdGuard Home + Tailscale",
      en: "Network-Wide Ad Blocking — AdGuard Home + Tailscale",
    },
    summary: {
      es: "Sustituí un servicio de pago de filtrado DNS por AdGuard Home autoalojado en mi NAS, con las blocklists de HaGeZi. Tailscale lo convierte en DNS privado bajo demanda desde el móvil, estés donde estés.",
      en: "Replaced a paid DNS filtering service with self-hosted AdGuard Home on my NAS, using HaGeZi blocklists. Tailscale turns it into on-demand private DNS from my phone, anywhere.",
    },
    tags: ["tag.dns", "tag.privacy", "tag.selfHosted", "tag.adguardHome", "tag.tailscale"],
    image: "/projects/adguard-dashboard.webp",
    imageAlt: {
      es: "Captura del panel de control de AdGuard Home con estadísticas de consultas DNS, peticiones filtradas y dominios más bloqueados",
      en: "Screenshot of the AdGuard Home dashboard showing DNS query stats, filtered requests, and top blocked domains",
    },
    links: [],
  },
  {
    id: "qnap-minecraft",
    short: "Minecraft",
    context: "personal",
    status: "done",
    featured: false,
    title: {
      es: "Servidor de Minecraft en NAS QNAP",
      en: "Minecraft Server on QNAP NAS",
    },
    summary: {
      es: "Montaje y hosting de un servidor de Minecraft en un NAS QNAP: servicio en contenedor, control de accesos, copias y documentación clara.",
      en: "Setup and hosting of a Minecraft server on a QNAP NAS: containerized service, access control, backups and clear documentation.",
    },
    tags: ["tag.homelab", "tag.qnap", "tag.minecraft", "tag.docker", "tag.docs"],
    image: "/projects/qnap-minecraft.webp",
    imageAlt: {
      es: "Captura del servidor de Minecraft alojado en un NAS QNAP",
      en: "Screenshot of Minecraft server hosted on a QNAP NAS",
    },
    links: [],
  },
  {
    id: "packet-tracer-network",
    short: "Packet Tracer",
    context: "academic",
    status: "done",
    featured: false,
    title: {
      es: "Diseño y simulación de red (Packet Tracer)",
      en: "Network Design & Simulation (Packet Tracer)",
    },
    summary: {
      es: "Diseño por capas, VLANs, plan de direccionamiento y conceptos básicos de routing simulados en Packet Tracer.",
      en: "Layered design, VLANs, addressing plan and routing basics simulated in Packet Tracer.",
    },
    tags: ["tag.networking", "tag.packetTracer", "tag.simulation"],
    image: "/projects/packet-tracer.webp",
    imageAlt: {
      es: "Captura del diagrama de topología en Cisco Packet Tracer",
      en: "Topology diagram screenshot from Cisco Packet Tracer",
    },
    links: [],
  },
  {
    id: "pc-consumer-behavior",
    short: { es: "Comportamiento del consumidor", en: "Consumer behaviour" },
    context: "academic",
    status: "done",
    featured: false,
    title: {
      es: "Análisis del comportamiento del consumidor (P.C.)",
      en: "P.C. Consumer Behavior Analysis",
    },
    summary: {
      es: "Análisis de cómo estudiantes y jóvenes adultos eligen entre aplicaciones de comunicación como Discord, WhatsApp e Instagram Direct.",
      en: "Analysis of how students and young adults choose between communication apps such as Discord, WhatsApp and Instagram Direct.",
    },
    tags: ["tag.research", "tag.consumerBehavior", "tag.communicationApps", "tag.socialMedia"],
    image: "/projects/chart.webp",
    imageAlt: {
      es: "Gráfico de barras que compara el uso de Discord, WhatsApp e Instagram Direct entre estudiantes y jóvenes adultos",
      en: "Bar chart comparing how students and young adults use Discord, WhatsApp and Instagram Direct",
    },
    links: [{ label: { es: "Leer más", en: "Read more" }, url: "/projects/pcconsu.pdf" }],
  },
];

// Oculto en la web (estaba como "hidden" en projects.json): guía de conciliación (PDF en public/projects/worklife.pdf).

export const caseStudies = projects.filter((p) => p.caseStudy);
export const projectById = (id) => projects.find((p) => p.id === id);
