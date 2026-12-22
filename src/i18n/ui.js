// src/i18n/ui.js
// Idiomas, textos de interfaz y utilidades de rutas.
// Todo se resuelve al construir: el HTML ya sale traducido (sin JS).
// Si falta una clave o un idioma, el build falla (useT/pick lanzan un error).

export const LANGS = ["es", "en"];
export const DEFAULT_LANG = "es";
export const OG_LOCALE = { es: "es_ES", en: "en_US" };
export const LANG_NAME = { es: "Español", en: "English" };

/** Ruta neutra ("/projects/") → ruta del idioma ("/en/projects/"). */
export function localize(path, lang) {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return lang === DEFAULT_LANG ? clean : `/${lang}${clean}`;
}

/** Ruta del idioma → ruta neutra. "/en/projects/" → "/projects/". */
export function neutralPath(pathname) {
  for (const l of LANGS) {
    if (l === DEFAULT_LANG) continue;
    if (pathname === `/${l}` || pathname === `/${l}/`) return "/";
    if (pathname.startsWith(`/${l}/`)) return pathname.slice(l.length + 1);
  }
  return pathname;
}

/** Valor bilingüe {es, en} → texto del idioma. Falla si falta. */
export function pick(value, lang, where = "") {
  if (typeof value === "string") return value;
  const v = value?.[lang];
  if (typeof v !== "string" || v.trim() === "") {
    throw new Error(`Falta el texto en "${lang}"${where ? ` (${where})` : ""}`);
  }
  return v;
}

const PROV = "[PROVISIONAL]";
/** ¿Es un texto provisional, pendiente de que Álvaro lo escriba? */
export const isProvisional = (s) => typeof s === "string" && s.startsWith(PROV);
/** Texto sin la marca de provisional (para <meta>, alt, etc.). */
export const plain = (s) => (isProvisional(s) ? s.slice(PROV.length).trim() : s);

export const dict = {
  es: {
    "site.name": "Álvaro Silva",
    "site.skip": "Saltar al contenido",
    "site.description":
      "[PROVISIONAL] Portfolio de Álvaro Silva: proyectos de infraestructura autoalojada, seguridad de la cadena de suministro y desarrollo.",

    "nav.home": "Inicio",
    "nav.about": "Sobre mí",
    "nav.projects": "Proyectos",
    "nav.contact": "Contacto",
    "nav.cv": "CV",
    "nav.experience": "Experiencia",
    "nav.skills": "Habilidades",
    "home.experience": "Experiencia",
    "home.skills": "Habilidades",
    "home.contact": "Contacto",
    "home.cv": "Descargar CV",
    "home.socials": "Perfiles y correo",
    "nas.hello": "¡Hola!",
    "path.present": "actualidad",
    "nas.morning": "¡Buenos días!",
    "nas.afternoon": "¡Buenas tardes!",
    "nas.night": "¡Buenas noches!",
    "nas.today": "Hoy a las {at}: {text}.",
    "nas.yesterday": "Ayer a las {at}: {text}.",
    "nav.menu": "Menú",
    "nav.primary": "Navegación principal",
    "lang.switch": "Read in English",
    "lang.switchShort": "EN",
    "theme.toggle": "Cambiar entre tema claro y oscuro",

    "footer.rights": "Todos los derechos reservados.",
    "footer.contact": "Contacto",

    "home.title": "Álvaro Silva · Portfolio",
    "home.role": "Estudiante DAM · Futuro especialista en Ciberseguridad",
    "home.lead":
      "Estudio DAM en Vedruna Vall Terrassa y acabo de terminar mis prácticas en AmplifySoft. Construyo cosas, las rompo a propósito y lo documento todo.",
    "home.looking": "Busco un trabajo de soporte o sistemas en el que pueda ser útil y seguir creciendo.",
    "home.cta.projects": "Ver proyectos",
    "home.cta.about": "Sobre mí",
    "home.photoAlt": "Foto de Álvaro Silva",
    "home.now.title": "Ahora",
    "home.now.body": "[PROVISIONAL] Prácticas terminadas (mayo–noviembre de 2026). Este curso, DAM; el que viene, ASIX.",
    "home.focus.title": "Enfoque",
    "home.focus.body": "Mentalidad security-first, experimentos en el homelab y documentar todo.",
    "home.goal.title": "Objetivo",
    "home.goal.body": "[PROVISIONAL] Terminar DAM y ASIX y seguir publicando proyectos.",
    "home.featured": "Proyectos destacados",
    "home.allProjects": "Ver todos los proyectos",
    "home.bays": "Qué hay en cada bahía",
    "home.path": "Trayectoria",
    "nas.caption": "Mi NAS, con un proyecto en cada bahía",
    "nas.done": "En servicio",
    "nas.progress": "En desarrollo",
    "nas.bay": "Bahía",
    "nas.empty": "LIBRE",
    "nas.emptySr": "libre, para el próximo proyecto",
    "nas.idleLine": "{n} proyectos en {total} bahías.",

    "about.title": "Sobre mí",
    "about.metaDescription": "Trayectoria, formación, experiencia y con qué trabajo.",
    "about.subtitle":
      "Trayectoria, skills, intereses y objetivos como estudiante de DAM con foco en ciberseguridad, desarrollo seguro y documentación clara.",
    "about.cv.download": "Descargar CV (PDF)",
    "about.cv.view": "Ver CV online",
    "about.background": "Trayectoria",
    "about.education": "Formación",
    "about.experience": "Experiencia",
    "about.certs": "Certificaciones",
    "about.interests": "Intereses, objetivos y motivación",
    "about.skills": "Con qué trabajo",
    "about.skills.intro": "Cada tecnología, con los proyectos donde la he usado.",
    "about.skills.coursework": "Formación (DAM)",

    "projects.title": "Proyectos",
    "projects.metaDescription": "Proyectos profesionales, personales y académicos.",
    "projects.intro":
      "Lista curada de proyectos académicos, configuraciones de homelab y trabajo personal — ordenados del más reciente al más antiguo.",
    "projects.empty": "Aún no hay proyectos para mostrar.",
    "projects.caseStudy": "Leer el caso",
    "projects.back": "Todos los proyectos",
    "projects.problem": "El problema",
    "projects.did": "Qué hice",
    "projects.result": "Resultado",
    "projects.stack": "Tecnologías",
    "projects.context.label": "Tipo",
    "projects.links": "Enlaces",
    "projects.context.professional": "Proyecto profesional",
    "projects.context.personal": "Proyecto personal",
    "projects.context.academic": "Proyecto académico",
    "projects.status.done": "Completado",
    "projects.status.inProgress": "En progreso",
    "projects.filter.label": "Filtrar proyectos",
    "projects.filter.all": "Todos",

    "contact.title": "Contacto",
    "contact.metaDescription": "Cómo contactar con Álvaro Silva.",
    "contact.intro":
      "Mándame un mensaje o escríbeme directamente — siempre abierto a una buena conversación.",
    "contact.email": "Correo",
    "contact.emailMe": "Escríbeme",
    "contact.copy": "Copiar el correo",
    "contact.copied": "Correo copiado",
    "contact.done": "¡Copiado!",
    "contact.copyFailed": "No se pudo copiar. Selecciona la dirección y cópiala a mano.",
    "contact.location": "Ubicación",
    "contact.profiles": "Perfiles",

    "cv.title": "CV",
    "cv.metaDescription": "CV de Álvaro Silva en PDF.",
    "cv.summary":
      "Trayectoria, skills, intereses y objetivos como estudiante de DAM con foco en ciberseguridad, desarrollo seguro y documentación clara.",
    "cv.download": "Descargar CV (PDF)",
    "cv.openNew": "Abrir en una pestaña nueva",
    "cv.note": "El PDF es la fuente canónica y se actualizará conforme complete nuevos proyectos.",
    "cv.fallback": "Si el PDF no se carga, descárgalo con el botón de arriba o ábrelo en una pestaña nueva.",
    "cv.frameTitle": "CV en PDF",

    "prov.tag": "PROVISIONAL",
    "prov.title": "Texto provisional: pendiente de que Álvaro lo escriba",

    "tag.security": "Seguridad",
    "tag.blueTeam": "Blue team",
    "tag.cra": "CRA",
    "tag.docker": "Docker",
    "tag.githubActions": "GitHub Actions",
    "tag.supplyChain": "Cadena de suministro",
    "tag.ai": "IA",
    "tag.selfHosted": "Autoalojado",
    "tag.homelab": "Homelab",
    "tag.tailscale": "Tailscale",
    "tag.dns": "DNS",
    "tag.privacy": "Privacidad",
    "tag.adguardHome": "AdGuard Home",
    "tag.qnap": "QNAP",
    "tag.minecraft": "Minecraft",
    "tag.docs": "Documentación",
    "tag.networking": "Redes",
    "tag.packetTracer": "Packet Tracer",
    "tag.simulation": "Simulación",
    "tag.astro": "Astro",
    "tag.tailwind": "Tailwind",
    "tag.i18n": "Internacionalización",
    "tag.research": "Investigación",
    "tag.consumerBehavior": "Comportamiento del consumidor",
    "tag.communicationApps": "Aplicaciones de comunicación",
    "tag.socialMedia": "Redes sociales",
    "tag.python": "Python",
    "tag.android": "Android",
    "tag.kotlin": "Kotlin",
    "tag.caddy": "Caddy",
    "tag.backups": "Copias de seguridad",
    "tag.api": "API",
    "tag.finance": "Finanzas",
    "tag.linux": "Linux",
    "tag.vr": "Realidad virtual",
    "tag.unreal": "Unreal Engine",
    "tag.cpp": "C++",
    "tag.git": "Git",
  },

  en: {
    "site.name": "Álvaro Silva",
    "site.skip": "Skip to content",
    "site.description":
      "[PROVISIONAL] Álvaro Silva's portfolio: self-hosted infrastructure, software supply chain security and development projects.",

    "nav.home": "Home",
    "nav.about": "About",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "nav.cv": "CV",
    "nav.experience": "Experience",
    "nav.skills": "Skills",
    "home.experience": "Experience",
    "home.skills": "Skills",
    "home.contact": "Contact",
    "home.cv": "Download CV",
    "home.socials": "Profiles and email",
    "nas.hello": "Hello!",
    "path.present": "present",
    "nas.morning": "Good morning!",
    "nas.afternoon": "Good afternoon!",
    "nas.night": "Good evening!",
    "nas.today": "Today at {at}: {text}.",
    "nas.yesterday": "Yesterday at {at}: {text}.",
    "nav.menu": "Menu",
    "nav.primary": "Main navigation",
    "lang.switch": "Leer en español",
    "lang.switchShort": "ES",
    "theme.toggle": "Switch between light and dark theme",

    "footer.rights": "All rights reserved.",
    "footer.contact": "Contact",

    "home.title": "Álvaro Silva · Portfolio",
    "home.role": "DAM Student · Future Cybersecurity Specialist",
    "home.lead":
      "I study software development (DAM) at Vedruna Vall Terrassa and just finished my internship at AmplifySoft. I build things, break them on purpose, and document everything along the way.",
    "home.looking": "I'm looking for an IT support or systems job where I can be useful and keep growing.",
    "home.cta.projects": "View projects",
    "home.cta.about": "About me",
    "home.photoAlt": "Photo of Álvaro Silva",
    "home.now.title": "Now",
    "home.now.body": "[PROVISIONAL] Internship done (May–November 2026). This year, DAM; next year, ASIX.",
    "home.focus.title": "Focus",
    "home.focus.body": "Security-first mindset, homelab experiments, and documenting everything.",
    "home.goal.title": "Goal",
    "home.goal.body": "[PROVISIONAL] Finish DAM and ASIX and keep shipping projects.",
    "home.featured": "Featured projects",
    "home.allProjects": "See all projects",
    "home.bays": "What's in each bay",
    "home.path": "Background",
    "nas.caption": "My NAS, with one project in each bay",
    "nas.done": "In service",
    "nas.progress": "In development",
    "nas.bay": "Bay",
    "nas.empty": "EMPTY",
    "nas.emptySr": "empty, saving room for the next project",
    "nas.idleLine": "{n} projects in {total} bays.",

    "about.title": "About",
    "about.metaDescription": "Background, education, experience and what I work with.",
    "about.subtitle":
      "Background, skills, interests and goals as a DAM student with a focus on cybersecurity, secure development and clear documentation.",
    "about.cv.download": "Download CV (PDF)",
    "about.cv.view": "View CV online",
    "about.background": "Background",
    "about.education": "Education",
    "about.experience": "Experience",
    "about.certs": "Certifications",
    "about.interests": "Interests, goals & motivation",
    "about.skills": "What I work with",
    "about.skills.intro": "Each technology, with the projects where I used it.",
    "about.skills.coursework": "Coursework (DAM)",

    "projects.title": "Projects",
    "projects.metaDescription": "Professional, personal and academic projects.",
    "projects.intro":
      "A curated list of academic projects, homelab setups, and personal work — sorted newest first.",
    "projects.empty": "No projects to show yet.",
    "projects.caseStudy": "Read the case study",
    "projects.back": "All projects",
    "projects.problem": "The problem",
    "projects.did": "What I did",
    "projects.result": "Result",
    "projects.stack": "Stack",
    "projects.context.label": "Type",
    "projects.links": "Links",
    "projects.context.professional": "Professional project",
    "projects.context.personal": "Personal project",
    "projects.context.academic": "Academic project",
    "projects.status.done": "Done",
    "projects.status.inProgress": "In progress",
    "projects.filter.label": "Filter projects",
    "projects.filter.all": "All",

    "contact.title": "Contact",
    "contact.metaDescription": "How to get in touch with Álvaro Silva.",
    "contact.intro":
      "Drop me a message or reach out directly — always open to a good conversation.",
    "contact.email": "Email",
    "contact.emailMe": "Email me",
    "contact.copy": "Copy email address",
    "contact.copied": "Email address copied",
    "contact.done": "Copied!",
    "contact.copyFailed": "Couldn't copy it. Select the address and copy it by hand.",
    "contact.location": "Location",
    "contact.profiles": "Profiles",

    "cv.title": "CV",
    "cv.metaDescription": "Álvaro Silva's CV as a PDF.",
    "cv.summary":
      "Background, skills, interests and goals as a DAM student with a focus on cybersecurity, secure development and clear documentation.",
    "cv.download": "Download CV (PDF)",
    "cv.openNew": "Open in a new tab",
    "cv.note": "The PDF is the canonical source and will be updated as new projects are completed.",
    "cv.fallback": "If the PDF does not load, download it using the button above or open it in a new tab.",
    "cv.frameTitle": "CV as a PDF",

    "prov.tag": "PROVISIONAL",
    "prov.title": "Placeholder text: Álvaro still has to write it",

    "tag.security": "Security",
    "tag.blueTeam": "Blue team",
    "tag.cra": "CRA",
    "tag.docker": "Docker",
    "tag.githubActions": "GitHub Actions",
    "tag.supplyChain": "Supply chain",
    "tag.ai": "AI",
    "tag.selfHosted": "Self-hosted",
    "tag.homelab": "Homelab",
    "tag.tailscale": "Tailscale",
    "tag.dns": "DNS",
    "tag.privacy": "Privacy",
    "tag.adguardHome": "AdGuard Home",
    "tag.qnap": "QNAP",
    "tag.minecraft": "Minecraft",
    "tag.docs": "Documentation",
    "tag.networking": "Networking",
    "tag.packetTracer": "Packet Tracer",
    "tag.simulation": "Simulation",
    "tag.astro": "Astro",
    "tag.tailwind": "Tailwind",
    "tag.i18n": "Internationalization",
    "tag.research": "Research",
    "tag.consumerBehavior": "Consumer behavior",
    "tag.communicationApps": "Communication apps",
    "tag.socialMedia": "Social media",
    "tag.python": "Python",
    "tag.android": "Android",
    "tag.kotlin": "Kotlin",
    "tag.caddy": "Caddy",
    "tag.backups": "Backups",
    "tag.api": "API",
    "tag.finance": "Finance",
    "tag.linux": "Linux",
    "tag.vr": "Virtual reality",
    "tag.unreal": "Unreal Engine",
    "tag.cpp": "C++",
    "tag.git": "Git",
  },
};

/** t("clave") del idioma. Falla en el build si la clave no existe. */
export function useT(lang) {
  const d = dict[lang];
  if (!d) throw new Error(`Idioma desconocido: ${lang}`);
  return (key) => {
    const v = d[key];
    if (typeof v !== "string") throw new Error(`Falta la clave i18n "${key}" en "${lang}"`);
    return v;
  };
}
