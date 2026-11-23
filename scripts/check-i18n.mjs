// scripts/check-i18n.mjs
// Paridad de idiomas: falla (código 1) si falta una clave o un texto en algún idioma.
// También lista los textos [PROVISIONAL] que quedan por escribir.
// Uso: node scripts/check-i18n.mjs   (lo ejecuta "npm run build" antes de construir)

import { dict, LANGS, isProvisional } from "../src/i18n/ui.js";
import { projects } from "../src/data/projects.js";
import * as profile from "../src/data/profile.js";
import * as trayectoria from "../src/data/trayectoria.js";

const errores = [];
const provisionales = new Set();

// 1) Mismas claves en todos los idiomas
const claves = LANGS.map((l) => new Set(Object.keys(dict[l])));
for (const [i, l] of LANGS.entries()) {
  for (const [j, otro] of LANGS.entries()) {
    if (i === j) continue;
    for (const k of claves[i]) if (!claves[j].has(k)) errores.push(`ui: "${k}" está en ${l} y falta en ${otro}`);
  }
  for (const [k, v] of Object.entries(dict[l])) {
    if (typeof v !== "string" || !v.trim()) errores.push(`ui: "${k}" vacío en ${l}`);
    if (isProvisional(v)) provisionales.add(`ui ${k}`);
  }
}

// 2) Todo objeto con alguna clave de idioma tiene que tenerlas todas
function recorrer(valor, ruta) {
  if (Array.isArray(valor)) return valor.forEach((v, i) => recorrer(v, `${ruta}[${i}]`));
  if (valor && typeof valor === "object") {
    const deIdioma = LANGS.filter((l) => l in valor);
    if (deIdioma.length) {
      for (const l of LANGS) {
        const v = valor[l];
        if (typeof v !== "string" || !v.trim()) errores.push(`${ruta}: falta "${l}"`);
        else if (isProvisional(v)) provisionales.add(ruta);
      }
      return;
    }
    for (const [k, v] of Object.entries(valor)) recorrer(v, `${ruta}.${k}`);
    return;
  }
  if (isProvisional(valor)) provisionales.add(ruta);
}
projects.forEach((p) => recorrer(p, `projects.${p.id}`));
for (const [k, v] of Object.entries(profile)) recorrer(v, `profile.${k}`);
for (const [k, v] of Object.entries(trayectoria)) recorrer(v, `trayectoria.${k}`);

// 3) Etiquetas usadas que no existen en el diccionario
for (const p of projects) for (const tag of p.tags) for (const l of LANGS) if (!(tag in dict[l])) errores.push(`projects.${p.id}: etiqueta "${tag}" sin texto en ${l}`);

if (errores.length) {
  console.error(`✗ i18n: ${errores.length} problema(s):\n  ` + errores.join("\n  "));
  process.exit(1);
}
console.log(`✓ i18n: ${LANGS.join(" y ")} con la misma cobertura.`);
console.log(`  Textos [PROVISIONAL] pendientes: ${provisionales.size}`);
if (process.argv.includes("--provisionales")) for (const p of [...provisionales].sort()) console.log("   - " + p);
