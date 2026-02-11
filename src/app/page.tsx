"use client";

import { useEffect, useMemo, useState } from "react";
import { FiltersPanel } from "@/components/recommender/FiltersPanel";
import { ResultsTable } from "@/components/recommender/ResultsTable";
import { RecommendationPanel } from "@/components/recommender/RecommendationPanel";
import { Top5Cards } from "@/components/recommender/Top5Cards";
import { LeadForm } from "@/components/recommender/LeadForm";
import type { TypologyRow } from "@/types/typology";
import type { Filters, Weights } from "@/lib/recommend/types";

type RecommendResponse = { rows: TypologyRow[] };

export default function Page() {
  const [filters, setFilters] = useState<Filters>({
    deliveryYear: 2026,
    bedroomsMin: 2,
    areaMin: 60,
    priceMin: 60000,
    priceMax: 150000,
    district: null,
    amenities: [],
  });

  const [weights, setWeights] = useState<Weights>({
    wPrice: 0.25,
    wWalk: 0.25,
    wSecurity: 0.25,
    wFinishes: 0.15,
    wSunlight: 0.10,
  });

  const [rows, setRows] = useState<TypologyRow[]>([]);
  const [loading, setLoading] = useState(false);

  const top1 = useMemo(() => (rows.length ? rows[0] : null), [rows]);

  useEffect(() => {
    let cancelled = false;
    async function run() {
      setLoading(true);
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ filters, weights }),
      });
      const json = (await res.json()) as RecommendResponse;
      if (!cancelled) setRows(json.rows ?? []);
      setLoading(false);
    }
    run();
    return () => { cancelled = true; };
  }, [filters, weights]);

  return (
    <main style={{ padding: 18, maxWidth: 1250, margin: "0 auto" }}>
      <header style={{ display: "flex", alignItems: "baseline", gap: 14, marginBottom: 14 }}>
        <div style={{ width: 14, height: 14, borderRadius: 999, background: "rgba(90,200,250,0.9)" }} />
        <h1 style={{ margin: 0, fontSize: 34 }}>Recomendador de Tipologías (Demo)</h1>
      </header>
      <div style={{ opacity: 0.75, marginBottom: 16 }}>
        Demo end-to-end: filtros → recomendación → registro para CRM (leads + snapshot).
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "320px 1fr 340px", gap: 14, alignItems: "start" }}>
        <div style={{ display: "grid", gap: 14 }}>
          <FiltersPanel
            filters={filters}
            weights={weights}
            onChangeFilters={setFilters}
            onChangeWeights={setWeights}
          />
        </div>

        <div style={{ display: "grid", gap: 14 }}>
          <div style={{ opacity: 0.8, fontSize: 12 }}>
            {loading ? "Cargando..." : `Filas: ${rows.length}`}
          </div>
          <ResultsTable rows={rows} />
        </div>

        <div style={{ display: "grid", gap: 14 }}>
          <RecommendationPanel top={top1} />
          <Top5Cards rows={rows} />
          <LeadForm filters={filters} weights={weights} />
        </div>
      </div>

      <footer style={{ marginTop: 16, opacity: 0.6, fontSize: 12 }}>
        Plantilla editable: ajusta columnas, filtros y score a tu Supabase real.
      </footer>
    </main>
  );
}
