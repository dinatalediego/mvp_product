import type { TypologyRow } from "@/types/typology";
import { Card } from "./ui";

export function RecommendationPanel({ top }: { top: TypologyRow | null }) {
  return (
    <Card>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ fontSize: 18, fontWeight: 800 }}>Recomendación</div>
        {top?.project_name ? (
          <div style={{
            marginLeft: "auto",
            padding: "6px 10px",
            borderRadius: 999,
            background: "rgba(46, 204, 113, 0.15)",
            border: "1px solid rgba(46, 204, 113, 0.25)",
            color: "rgb(135, 255, 191)",
            fontSize: 12
          }}>
            Proyecto destacado: {top.project_name}
          </div>
        ) : null}
      </div>

      {!top ? (
        <div style={{ marginTop: 14, opacity: 0.7 }}>Sin resultados. Ajusta filtros.</div>
      ) : (
        <div style={{ marginTop: 14, textAlign: "center" }}>
          <div style={{ fontSize: 28, fontWeight: 900 }}>{top.project_name}</div>
          <div style={{ opacity: 0.75, marginTop: 6, fontSize: 13 }}>
            Código: {top.project_code} • Distrito: {top.district ?? "—"} • Entrega: {top.delivery_year ?? "—"}
          </div>

          <div style={{ marginTop: 12, fontSize: 13, opacity: 0.85 }}>
            {top.bedrooms ?? "—"}D • {(top.area_m2 ?? "—")} m²
          </div>

          <div style={{ marginTop: 12, fontSize: 12, opacity: 0.75 }}>
            Precio estimado (USD): {top.price_usd ?? "—"}
          </div>

          <div style={{ marginTop: 10, fontSize: 12, opacity: 0.75 }}>
            Score: {(top.score ?? 0).toFixed(2)}
          </div>

          <div style={{ marginTop: 14, textAlign: "left", fontSize: 12, opacity: 0.85 }}>
            <div style={{ fontWeight: 700, marginBottom: 6 }}>Por qué (plantilla)</div>
            <ul style={{ margin: 0, paddingLeft: 18 }}>
              <li>Alta seguridad (ajusta según tus columnas)</li>
              <li>Buen acceso/ubicación (walkability)</li>
              <li>Dentro del rango de presupuesto</li>
            </ul>
          </div>
        </div>
      )}
    </Card>
  );
}
