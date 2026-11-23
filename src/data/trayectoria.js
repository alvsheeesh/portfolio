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
        title: { es: "Prácticas en ciberseguridad y desarrollo", en: "Security and development intern" },
        org: "AmplifySoft",
        start: "2026-05",
        end: "2026-11",
        place: { es: "En remoto", en: "Remote" },
        items: [
          {
            es: "Firmé las imágenes Docker del producto con cosign en CI (x86 y ARM64), y el instalador on-premise dejó de aceptar imágenes sin firma válida.",
            en: "Signed the product's Docker images with cosign in CI (x86 and ARM64), and the on-premise installer stopped accepting images without a valid signature.",
          },
          {
            es: "Automaticé el SBOM y el escaneo diario de vulnerabilidades de los repositorios con GitHub Actions, con alertas al equipo para lo crítico.",
            en: "Automated SBOMs and daily vulnerability scans across the repositories with GitHub Actions, alerting the team to critical findings.",
          },
          {
            es: "Desarrollé funcionalidades de producto de extremo a extremo: un idioma nuevo, permisos por rol y webhooks con reintentos.",
            en: "Built product features end to end: a new language, role-based permissions and webhooks with retries.",
          },
        ],
      },
      {
        title: { es: "Técnico informático en prácticas (FCT del grado medio)", en: "IT technician intern (VET work placement)" },
        org: "Oikiacare",
        start: "2024-10",
        end: "2025-05",
        items: [
          { es: "Reparé y monté ordenadores para el equipo de una empresa de gestión de segundas residencias.", en: "Repaired and built PCs for the team at a second-home management company." },
          { es: "Llevé las redes sociales de la empresa (Instagram y Facebook).", en: "Ran the company's social media (Instagram and Facebook)." },
        ],
      },
      {
        title: { es: "Ayudante de instalación de calderas", en: "Boiler installation assistant" },
        org: { es: "Negocio familiar", en: "Family business" },
        when: { es: "Cuando hace falta, desde hace años", en: "Whenever needed, for years" },
        items: [
          { es: "[PROVISIONAL] Más de 400 calderas instaladas en casa de los clientes.", en: "[PROVISIONAL] Over 400 boilers installed in customers' homes." },
          { es: "[PROVISIONAL] Revisar cada instalación antes de darla por buena: en una caldera no existe el «ya lo arreglo luego».", en: "[PROVISIONAL] Checking every installation before signing it off: with a boiler there's no \"I'll fix it later\"." },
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
          { es: "[PROVISIONAL] Desarrollo de aplicaciones (DAM) este curso y administración de sistemas y redes (ASIX) el que viene: dos títulos superiores en tres años.", en: "[PROVISIONAL] Software development (DAM) this year and systems & network administration (ASIX) next year: two higher VET degrees in three years." },
        ],
      },
      {
        title: { es: "CFGM Sistemas Microinformáticos y Redes (SMR)", en: "Intermediate VET in Microcomputer Systems and Networks (SMR)" },
        org: "Salesianos Terrassa",
        start: "2023",
        end: "2025",
        place: { es: "Terrassa", en: "Terrassa" },
        items: [
          { es: "Montaje y reparación de equipos, redes y sistemas operativos. Prácticas en Oikiacare.", en: "PC building and repair, networking and operating systems. Work placement at Oikiacare." },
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
    entries: [], // vacía: la pestaña no se enseña hasta que haya algo (CTF, voluntariado, hackatones...)
  },
];
