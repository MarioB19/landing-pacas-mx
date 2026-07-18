// lib/calculo.js — Motor del DEMO de la Calculadora de Paca (adelanto público).
// Mismos supuestos que la spec de la app completa (Spec — Calculadora de Paca — 2026-07-18):
// clasificación típica 20/60/20, merma 5%, pesos relativos 3.5x / 2x / 0.8x, redondeo a $5.
// La app completa (de Brandon) usa la clasificación REAL de la usuaria; esto es el subset demo.

const CLASIFICACION_DEFAULT = { primera: 0.2, segunda: 0.6, tercera: 0.2 };
const MERMA_DEFAULT = 0.05;
const PESOS = { primera: 3.5, segunda: 2.0, tercera: 0.8 };
const META_DEFAULT = 2.5; // x2.5 sobre la inversión — meta media de la spec

export function formatoMXN(n) {
  const num = Math.round(Number(n) || 0);
  return "$" + num.toLocaleString("es-MX");
}

function redondear5(n) {
  return Math.max(5, Math.round(n / 5) * 5);
}

/**
 * Demo: calcula el adelanto con supuestos típicos.
 * @param {number} costoPaca  costo total (con flete)
 * @param {number} prendas    número de prendas aprox
 * @param {number} precioHoy  precio parejo actual (opcional, 0 = no dado)
 */
export function calcularPaca(costoPaca, prendas, precioHoy = 0, meta = META_DEFAULT) {
  const inversion = Math.max(0, Number(costoPaca) || 0);
  const totalPrendas = Math.max(1, Math.floor(Number(prendas) || 0));
  const vendibles = Math.max(1, Math.round(totalPrendas * (1 - MERMA_DEFAULT)));

  const cant = {
    primera: Math.round(vendibles * CLASIFICACION_DEFAULT.primera),
    segunda: Math.round(vendibles * CLASIFICACION_DEFAULT.segunda),
  };
  cant.tercera = Math.max(0, vendibles - cant.primera - cant.segunda);

  // Resolver precio base para que la venta total alcance inversion * meta
  const objetivo = inversion * meta;
  const unidadesPonderadas =
    cant.primera * PESOS.primera + cant.segunda * PESOS.segunda + cant.tercera * PESOS.tercera;
  const base = unidadesPonderadas > 0 ? objetivo / unidadesPonderadas : 0;

  const precios = {
    primera: redondear5(base * PESOS.primera),
    segunda: redondear5(base * PESOS.segunda),
    tercera: redondear5(base * PESOS.tercera),
  };

  const ventaSistema =
    cant.primera * precios.primera + cant.segunda * precios.segunda + cant.tercera * precios.tercera;
  const gananciaSistema = ventaSistema - inversion;

  // Punto de equilibrio: greedy de mayor a menor precio
  let porRecuperar = inversion;
  let prendasEquilibrio = 0;
  for (const catNombre of ["primera", "segunda", "tercera"]) {
    if (porRecuperar <= 0) break;
    const n = cant[catNombre];
    const p = precios[catNombre];
    if (p <= 0) continue;
    const usadas = Math.min(n, Math.ceil(porRecuperar / p));
    prendasEquilibrio += usadas;
    porRecuperar -= usadas * p;
  }

  // Comparador "hoy": precio parejo
  const hoy = Math.max(0, Number(precioHoy) || 0);
  const ventaHoy = hoy > 0 ? vendibles * hoy : null;
  const gananciaHoy = ventaHoy !== null ? ventaHoy - inversion : null;
  const dejasIr =
    gananciaHoy !== null ? Math.max(0, Math.round(gananciaSistema - gananciaHoy)) : null;

  return {
    inversion,
    vendibles,
    cant,
    precios,
    ventaSistema: Math.round(ventaSistema),
    gananciaSistema: Math.round(gananciaSistema),
    prendasEquilibrio,
    gananciaHoy: gananciaHoy !== null ? Math.round(gananciaHoy) : null,
    dejasIr,
  };
}
