// src/data/trayectoria.js — Concepto C. Pestañas «Experiencia / Formación / Extraescolar» de la home (como rython.dev).
// Entradas cortas: 2-3 viñetas como mucho. Lo demás va al caso de estudio o al CV.
// Fechas ISO (AAAA-MM); end null = en curso; sin start = sin línea de fechas. place opcional.
// [PROVISIONAL] = Álvaro lo revisa o lo escribe.

export const tabs = [
  {
    id: "work",
    label: { es: "Experiencia", en: "Experience" },
    entries: [
      {
        title: { es: "[PROVISIONAL] Prácticas en ciberseguridad y desarrollo", en: "[PROVISIONAL] Security and development intern" },
        org: "AmplifySoft",
        start: "2026-05",
        end: "2026-11",
        place: { es: "En remoto", en: "Remote" },
        items: [
          {
            es: "[PROVISIONAL] Firmé las imágenes Docker del producto con cosign en CI (x86 y ARM64), y el instalador on-premise dejó de aceptar imágenes sin firma válida.",
            en: "[PROVISIONAL] Signed the product's Docker images with cosign in CI (x86 and ARM64), and the on-premise installer stopped accepting images without a valid signature.",
          },
          {
            es: "[PROVISIONAL] Automaticé el SBOM y el escaneo diario de vulnerabilidades de los repositorios con GitHub Actions, con alertas al equipo para lo crítico.",
            en: "[PROVISIONAL] Automated SBOMs and daily vulnerability scans across the repositories with GitHub Actions, alerting the team to critical findings.",
          },
          {
            es: "[PROVISIONAL] Desarrollé funcionalidades de producto de extremo a extremo: un idioma nuevo, permisos por rol y webhooks con reintentos.",
            en: "[PROVISIONAL] Built product features end to end: a new language, role-based permissions and webhooks with retries.",
          },
        ],
      },
      {
        title: { es: "[PROVISIONAL] Técnico informático en prácticas (FCT del grado medio)", en: "[PROVISIONAL] IT technician intern (VET work placement)" },
        org: "Oikiacare",
        start: "2024-10",
        end: "2025-05",
        items: [
          { es: "[PROVISIONAL] Reparé y monté ordenadores para el equipo de una empresa de gestión de segundas residencias.", en: "[PROVISIONAL] Repaired and built PCs for the team at a second-home management company." },
          { es: "[PROVISIONAL] Llevé las redes sociales de la empresa (Instagram y Facebook).", en: "[PROVISIONAL] Ran the company's social media (Instagram and Facebook)." },
        ],
      },
      {
        title: { es: "[PROVISIONAL] Ayudante de instalación de calderas", en: "[PROVISIONAL] Boiler installation assistant" },
        org: { es: "Negocio familiar", en: "Family business" },
        when: { es: "Cuando hace falta, desde hace años", en: "Whenever needed, for years" },
        items: [
          { es: "[PROVISIONAL] Más de 400 instalaciones con mi padre, en casa de los clientes.", en: "[PROVISIONAL] Over 400 installations alongside my father, in customers' homes." },
          { es: "[PROVISIONAL] Trabajo con normas de seguridad estrictas, donde las cosas se hacen bien a la primera.", en: "[PROVISIONAL] Work under strict safety rules, where things have to be done right the first time." },
        ],
      },
    ],
  },
  {
    id: "education",
    label: { es: "Formación", en: "Education" },
    entries: [
      {
        title: { es: "CFGS DAM + ASIX (programa 3x2)", en: "Higher VET in Software Development + Systems & Networks (3x2)" },
        org: "Vedruna Vall Terrassa",
        start: "2025-09",
        end: null,
        place: { es: "Terrassa", en: "Terrassa" },
        items: [
          { es: "Ahora, DAM; el curso que viene, ASIX. Dos títulos en tres años.", en: "DAM now; ASIX next year. Two degrees in three years." },
        ],
      },
      {
        title: { es: "CFGM Sistemas Microinformáticos y Redes (SMR)", en: "Intermediate VET in Microcomputer Systems and Networks (SMR)" },
        org: "Salesianos Terrassa",
        start: "2023",
        end: "[PROVISIONAL] 2025",
        place: { es: "Terrassa", en: "Terrassa" },
        items: [
          { es: "[PROVISIONAL] Montaje y reparación de equipos, redes y sistemas operativos. Prácticas en Oikiacare.", en: "[PROVISIONAL] PC building and repair, networking and operating systems. Work placement at Oikiacare." },
        ],
      },
      {
        title: { es: "Autoformación", en: "Self-study" },
        items: [
          { es: "Laboratorios introductorios y fundamentos de seguridad", en: "Introductory security labs and foundations" },
          { es: "Laboratorios prácticos de Linux y redes (en progreso)", en: "Practical Linux & networking labs (ongoing)" },
        ],
      },
    ],
  },
  {
    id: "extra",
    label: { es: "Extraescolar", en: "Extracurricular" },
    entries: [
      {
        title: { es: "[PROVISIONAL] Servidores de Minecraft para mi grupo de amigos", en: "[PROVISIONAL] Minecraft servers for my group of friends" },
        items: [
          {
            es: "[PROVISIONAL] Los monto y los archivo con una sola orden, siempre con copia antes de borrar nada.",
            en: "[PROVISIONAL] I spin them up and archive them with a single command, always backing up before anything is deleted.",
          },
          {
            es: "[PROVISIONAL] Mi propio modpack (NeoForge 1.21.1, empaquetado con packwiz): una isla por jugador y un viaje a la Luna.",
            en: "[PROVISIONAL] My own modpack (NeoForge 1.21.1, packaged with packwiz): one island per player and a trip to the Moon.",
          },
        ],
      },
    ],
  },
];
