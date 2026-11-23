// src/data/naslog.js — Concepto C. Tareas programadas reales del NAS (hora de Madrid).
// La pantalla del frontal enseña la última que ha tocado. every: day | sunday | month (día 1).
// Sin datos sensibles: solo qué se hace y a qué hora, nada de rutas, volúmenes ni servicios expuestos.
export const events = [
  { at: "01:00", every: "day", text: { es: "instantánea de los datos", en: "data snapshot" } },
  { at: "05:00", every: "day", text: { es: "portadas y letras nuevas para el coche", en: "new covers and lyrics for the car" } },
  { at: "11:00", every: "sunday", text: { es: "prueba SMART rápida de los cinco discos", en: "quick SMART test on all five disks" } },
  { at: "11:00", every: "month", text: { es: "prueba SMART completa de los cinco discos", en: "full SMART test on all five disks" } },
  { at: "12:00", every: "day", text: { es: "copia diaria versionada", en: "daily versioned backup" } },
  { at: "14:00", every: "day", text: { es: "instantánea diaria del volumen principal", en: "daily snapshot of the main volume" } },
  { at: "18:00", every: "day", text: { es: "instantánea del disco de copias", en: "snapshot of the backup disk" } },
];
