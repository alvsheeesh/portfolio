// src/data/profile.js
// Datos personales del portfolio, en los dos idiomas. [PROVISIONAL] = borrador que reescribe Álvaro.

export const person = {
  name: "Álvaro Silva",
  fullName: "Álvaro Silva Chávez",
  email: "silvachavez07@gmail.com",
  location: { es: "Terrassa (Barcelona)", en: "Terrassa (Barcelona), Spain" },
  github: "https://github.com/alvsheeesh",
  linkedin: "https://www.linkedin.com/in/alvaro-silva2007/",
  cv: "/cv-alvaro-silva.pdf",
  photo: "/profile.webp",
};

export const background = [
  {
    es: "[PROVISIONAL] Estudio DAM en Vedruna Vall Terrassa y el curso que viene haré ASIX, con el programa 3x2: dos títulos en tres años. De mayo a noviembre de 2026 hice las prácticas en AmplifySoft. Me gusta construir cosas que funcionen y escribir cómo las he hecho.",
    en: "[PROVISIONAL] I study software development (DAM) at Vedruna Vall Terrassa, and next year I'll do systems and networks (ASIX) through the 3x2 programme: two degrees in three years. From May to November 2026 I did my internship at AmplifySoft. I like building things that actually work and writing down how I did it.",
  },
  {
    es: "[PROVISIONAL] En casa tengo un NAS QNAP que funciona las 24 horas: DNS con bloqueo, servidores de Minecraft, mis finanzas, la pantalla del coche y Metso, mi asistente personal. En el lado del software, intento pensar en seguridad desde el principio, no añadirla al final.",
    en: "[PROVISIONAL] At home I run a QNAP NAS around the clock: DNS blocking, Minecraft servers, my finances, my car's screen and Metso, my personal assistant. On the software side, I try to think about security from the start, not bolt it on at the end.",
  },
];

// Formación. Fechas en formato ISO (AAAA-MM); end null = en curso.
export const education = [
  {
    title: {
      es: "CFGS DAM + ASIX (programa 3x2)",
      en: "Higher VET in Software Development (DAM) + Systems & Networks (ASIX), 3x2 programme",
    },
    place: "Vedruna Vall Terrassa",
    start: "[PROVISIONAL] 2025-09",
    end: null,
    note: {
      es: "[PROVISIONAL] Ahora, DAM; el curso que viene, ASIX. Dos títulos en tres años.",
      en: "[PROVISIONAL] DAM now; ASIX next year. Two degrees in three years.",
    },
  },
];

export const experience = [
  {
    role: { es: "Prácticas", en: "Intern" },
    org: "AmplifySoft",
    start: "2026-05-06",
    end: "2026-11-13",
    items: [
      {
        es: "[PROVISIONAL] SBOM automatizado y escaneo diario de vulnerabilidades en los repositorios de la empresa con GitHub Actions, con informe central y alertas al equipo para los hallazgos críticos.",
        en: "[PROVISIONAL] Automated SBOMs and daily vulnerability scans across the company's repositories with GitHub Actions, with a central report and team alerts for critical findings.",
      },
      {
        es: "[PROVISIONAL] Firma de imágenes Docker con cosign en CI (x86 y ARM64) y verificación obligatoria en el instalador on-premise, con gestión y rotación de claves públicas.",
        en: "[PROVISIONAL] Docker image signing with cosign in CI (x86 and ARM64) and mandatory verification in the on-premise installer, with public key management and rotation.",
      },
      {
        es: "[PROVISIONAL] Controles de seguridad antes del push y en CI: bloqueo de dependencias vulnerables con arreglo disponible y análisis estático con Semgrep, documentados para el equipo.",
        en: "[PROVISIONAL] Security checks before push and in CI: blocking vulnerable dependencies with an available fix and static analysis with Semgrep, documented for the team.",
      },
      {
        es: "[PROVISIONAL] Escritorio remoto autoalojado (RustDesk) en Docker, con guía de usuario.",
        en: "[PROVISIONAL] Self-hosted remote desktop (RustDesk) on Docker, with a user guide.",
      },
      {
        es: "[PROVISIONAL] Deuda técnica de MongoDB: límites de ficheros y causa raíz de un bucle de reinicios.",
        en: "[PROVISIONAL] MongoDB technical debt: file limits and the root cause of a restart loop.",
      },
      {
        es: "[PROVISIONAL] Funcionalidades de producto de extremo a extremo: un idioma nuevo, permisos por rol y webhooks configurables con reintentos e historial.",
        en: "[PROVISIONAL] End-to-end product features: a new language, role-based permissions and configurable webhooks with retries and history.",
      },
      {
        es: "[PROVISIONAL] Firma y notarización de una app de macOS en CI.",
        en: "[PROVISIONAL] Signing and notarization of a macOS app in CI.",
      },
      {
        es: "[PROVISIONAL] Páginas legales y flujos de consentimiento de la web del producto.",
        en: "[PROVISIONAL] Legal pages and consent flows for the product website.",
      },
    ],
  },
];

export const certifications = [
  {
    es: "Laboratorios introductorios y fundamentos de seguridad (autoformación)",
    en: "Introductory security labs and foundations (self-study)",
  },
  { es: "Laboratorios prácticos de Linux y redes (en progreso)", en: "Practical Linux & networking labs (ongoing)" },
];

export const interests = [
  { es: "Código seguro, hardening y despliegues reproducibles", en: "Secure coding, hardening and reproducible deployments" },
  { es: "Documentación clara y compartición de conocimiento", en: "Clear documentation and knowledge sharing" },
  {
    es: "Construir un portfolio que muestre progreso real y valor práctico",
    en: "Building a portfolio that shows real progress and practical value",
  },
];

// Con qué trabajo: cada tecnología con los proyectos (ids de projects.js) donde se usó.
// "coursework" = asignaturas de DAM (sin proyecto publicado todavía).
export const skills = [
  { name: "Docker", where: ["cra-image-signing", "homelab", "fin", "car-screen", "qnap-minecraft"] },
  { name: "GitHub Actions", where: ["cra-image-signing"] },
  { name: "cosign / Sigstore", where: ["cra-image-signing"] },
  { name: "Semgrep", where: ["cra-image-signing"] },
  { name: "Linux", where: ["homelab", "qnap-minecraft"] },
  { name: "Python", where: ["homelab", "fin", "car-screen", "metso-ai-agent"] },
  { name: "Kotlin (Android)", where: ["car-screen"] },
  { name: "JavaScript", where: ["homelab", "portfolio-site"] },
  { name: "Astro + Tailwind", where: ["portfolio-site"] },
  { name: "Git", where: ["homelab", "fin", "car-screen", "portfolio-site"] },
  { name: "DNS / Networking", where: ["adguard-tailscale-dns", "packet-tracer-network"] },
  { name: "Java", where: ["coursework"] },
  { name: "SQL", where: ["coursework"] },
  { name: "C++", where: ["coursework"] },
];
