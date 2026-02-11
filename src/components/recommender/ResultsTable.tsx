import type { TypologyRow } from "@/types/typology";
import { Card } from "./ui";

export function ResultsTable({ rows }: { rows: TypologyRow[] }) {
  return (
    <Card>
      <div style={{ fontWeight: 700, marginBottom: 10 }}>Resultados</div>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ textAlign: "left", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
              <th style={{ padding: 8, opacity: 0.8 }}>codigo_proyecto</th>
              <th style={{ padding: 8, opacity: 0.8 }}>nombre</th>
              <th style={{ padding: 8, opacity: 0.8 }}>score</th>
              <th style={{ padding: 8, opacity: 0.8 }}>distrito</th>
              <th style={{ padding: 8, opacity: 0.8 }}>entrega_anio</th>
              <th style={{ padding: 8, opacity: 0.8 }}>dorm</th>
              <th style={{ padding: 8, opacity: 0.8 }}>area_m2</th>
              <th style={{ padding: 8, opacity: 0.8 }}>price_usd</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                <td style={{ padding: 8, fontWeight: 700 }}>{r.project_code}</td>
                <td style={{ padding: 8 }}>{r.project_name}</td>
                <td style={{ padding: 8 }}>{(r.score ?? 0).toFixed(3)}</td>
                <td style={{ padding: 8 }}>{r.district ?? "—"}</td>
                <td style={{ padding: 8 }}>{r.delivery_year ?? "—"}</td>
                <td style={{ padding: 8 }}>{r.bedrooms ?? "—"}</td>
                <td style={{ padding: 8 }}>{r.area_m2 ?? "—"}</td>
                <td style={{ padding: 8 }}>{r.price_usd ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: 10, fontSize: 12, opacity: 0.7 }}>
        Esta tabla representa la base #2 (<code>typologies</code>) filtrada por columnas.
      </div>
    </Card>
  );
}
