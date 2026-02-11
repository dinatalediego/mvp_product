import type { TypologyRow } from "@/types/typology";
import type { Filters, Weights } from "./types";
import { scoreRow } from "./score";

/**
 * Aplica score a un set ya filtrado (hard filters).
 */
export function applyScoring(rows: TypologyRow[], filters: Filters, weights: Weights) {
  const priceMin = filters.priceMin ?? undefined;
  const priceMax = filters.priceMax ?? undefined;

  return rows
    .map(r => ({ ...r, score: scoreRow(r, weights, priceMin, priceMax) }))
    .sort((a, b) => (b.score ?? 0) - (a.score ?? 0));
}
