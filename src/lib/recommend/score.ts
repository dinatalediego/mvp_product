import type { TypologyRow } from "@/types/typology";
import type { Weights } from "./types";

function clamp01(x: number) {
  return Math.max(0, Math.min(1, x));
}

/**
 * Score simple y explicable (MVP):
 * - Features 0..1 (si tus columnas no están en 0..1, normaliza antes)
 * - priceScore: más barato = mejor (dentro del set)
 */
export function scoreRow(row: TypologyRow, weights: Weights, priceMin?: number, priceMax?: number) {
  const wPrice = weights.wPrice ?? 0.25;
  const wWalk = weights.wWalk ?? 0.25;
  const wSec  = weights.wSecurity ?? 0.25;
  const wFin  = weights.wFinishes ?? 0.15;
  const wSun  = weights.wSunlight ?? 0.10;

  const walk = clamp01(row.walkability_score ?? 0.5);
  const sec  = clamp01(row.security_score ?? 0.5);
  const fin  = clamp01(row.finishes_score ?? 0.5);
  const sun  = clamp01(row.sunlight_score ?? 0.5);

  let priceScore = 0.5;
  const p = row.price_usd ?? null;
  if (p != null && priceMin != null && priceMax != null && priceMax > priceMin) {
    // Normaliza dentro del rango: más barato -> más score
    const t = (p - priceMin) / (priceMax - priceMin);
    priceScore = clamp01(1 - t);
  }

  const score = wPrice*priceScore + wWalk*walk + wSec*sec + wFin*fin + wSun*sun;
  return clamp01(score);
}
