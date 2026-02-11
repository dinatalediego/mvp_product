import type { TypologyRow } from "@/types/typology";
import { Card } from "./ui";

export function Top5Cards({ rows }: { rows: TypologyRow[] }) {
  const top = rows.slice(0, 5);

  return (
    <Card>
      <div style={{ fontWeight: 700, marginBottom: 10 }}>Top 5 (tarjetas)</div>
      <div style={{ display: "grid", gap: 10 }}>
        {top.map((r) => (
          <div key={r.id} style={{
            padding: 10,
            borderRadius: 12,
            border: "1px solid rgba(255,255,255,0.08)",
            background: "rgba(0,0,0,0.18)"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
              <div style={{ fontWeight: 800 }}>{r.project_name}</div>
              <div style={{ opacity: 0.75, fontSize: 12 }}>{(r.score ?? 0).toFixed(2)}</div>
            </div>
            <div style={{ opacity: 0.75, fontSize: 12, marginTop: 4 }}>
              {r.district ?? "—"} • {r.delivery_year ?? "—"} • {r.bedrooms ?? "—"}D • {r.area_m2 ?? "—"} m²
            </div>
          </div>
        ))}
        {top.length === 0 ? <div style={{ opacity: 0.7 }}>Sin resultados.</div> : null}
      </div>
    </Card>
  );
}
