// src/data/bays.js — Concepto C («el NAS como portada»).
// Una bahía por proyecto, en este orden. label = nombre corto del frontal (va con letra monoespaciada).
// El LED sale del estado del proyecto: done → «en servicio» (verde), inProgress → «en desarrollo» (ámbar).

export const bays = [
  { project: "cra-image-signing", label: { es: "CRA", en: "CRA" } },
  { project: "homelab", label: { es: "HOMELAB", en: "HOMELAB" } },
  { project: "fin", label: { es: "FIN", en: "FIN" } },
  { project: "car-screen", label: { es: "CAR SCREEN", en: "CAR SCREEN" } },
  { project: "metso-ai-agent", label: { es: "METSO", en: "METSO" } },
  { project: "adguard-tailscale-dns", label: { es: "ADGUARD", en: "ADGUARD" } },
  { project: "qnap-minecraft", label: { es: "MINECRAFT", en: "MINECRAFT" } },
  { project: "takt", label: { es: "TAKT", en: "TAKT" } },
  // { empty: true } = bahía libre: sitio para el próximo proyecto
];
