// src/i18n/dates.js
// Fechas ISO ("2026-05" o "2026-05-06") → "mayo de 2026" / "May 2026".
import { isProvisional, plain } from "./ui.js";

export function monthYear(iso, lang) {
  const raw = plain(iso);
  const [y, m] = raw.split("-").map(Number);
  const d = new Date(Date.UTC(y, (m || 1) - 1, 1));
  const s = new Intl.DateTimeFormat(lang === "es" ? "es-ES" : "en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(d);
  return isProvisional(iso) ? `[PROVISIONAL] ${s}` : s;
}

export function range(start, end, lang) {
  const now = lang === "es" ? "actualidad" : "present";
  return { from: monthYear(start, lang), to: end ? monthYear(end, lang) : now };
}

// Mes corto, como en rython.dev: "may 2026" / "May 2026"
export function monthShort(iso, lang) {
  if (isProvisional(iso)) return `[PROVISIONAL] ${monthShort(plain(iso), lang)}`;
  if (!iso.includes("-")) return iso; // solo el año
  const [y, m] = plain(iso).split("-").map(Number);
  const d = new Date(Date.UTC(y, (m || 1) - 1, 1));
  const s = new Intl.DateTimeFormat(lang === "es" ? "es-ES" : "en-GB", { month: "short", year: "numeric", timeZone: "UTC" }).format(d);
  return s.replace(".", "");
}
