# Verificación: concepto C (el NAS como portada)

Fecha: 2026-11-23. Rama `lab/concepto-c` (sale de `lab/base`). Todo se ejecutó en contenedores en el NAS.

## Comandos
```sh
.lab/bin/n .lab/concepto-c 'npm ci --ignore-scripts && npm run build'
.lab/bin/pw 'node verify.mjs /lab/concepto-c/dist /lab/concepto-c-verificacion'
.lab/bin/pw 'node probar-nas.mjs'        # interacción del frontal
.lab/bin/pw 'node lh.mjs C=/lab/concepto-c/dist'
```

## Resultados
- Build: 30 páginas, sin errores. Paridad de idiomas: OK.
- `verify.mjs`: 30/30 páginas sin problemas (sin JS, movimiento reducido, axe AA en los dos temas, consola, desborde a 4 anchos).
- Frontal del NAS (`probar-nas.mjs`), salida real:
  ```
  inicio: 8 bahías, un proyecto en cada una
  ratón en bahía 2: Homelab en un NAS QNAP
  ratón fuera: 8 bahías, un proyecto en cada una
  foco en bahía 7: Servidor de Minecraft en NAS QNAP
  Tab a la 8: Página web de portfolio
  Tab fuera del panel: 8 bahías, un proyecto en cada una
  nombre accesible bahía 1: 1 CRA : Cumplimiento del CRA (UE) — Releases de Docker firmadas. En servicio.
  ```
  La pantalla del frontal es `aria-hidden` (el enlace de cada bahía ya dice proyecto y estado) y sin JS enseña el texto por defecto.
- Capturas: 240 en `.lab/concepto-c-verificacion/capturas/`. Revisadas a mano: home oscuro 1280 y claro 375, y el estado con el ratón sobre una bahía (`nas-hover.png`).
- Lighthouse móvil, después de precargar la fuente (antes: CLS 0,129 en `/projects/`):
  - `/`: 99 / 100 / 100 / 100 (LCP 2,0 s, CLS 0, 163 KiB)
  - `/projects/`: 100 / 100 / 100 / 100 (LCP 1,8 s, CLS 0, 111 KiB)
  - `/en/about/`: 100 / 100 / 100 / 100 (LCP 1,8 s, CLS 0, 116 KiB)

## Lo que no se comprobó
- View Transitions (bahía → título del proyecto) solo en Chrome/Edge y Safari recientes; no probado en Safari.
- Con lector de pantalla real (NVDA, VoiceOver) no se ha probado; solo nombres accesibles con Playwright y axe.
- Revisor independiente: no lanzado.
