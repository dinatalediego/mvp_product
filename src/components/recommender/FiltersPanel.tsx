"use client";

import { Card, Input, Label, Select } from "./ui";
import type { Filters, Weights } from "@/lib/recommend/types";

export function FiltersPanel({
  filters,
  weights,
  onChangeFilters,
  onChangeWeights,
}: {
  filters: Filters;
  weights: Weights;
  onChangeFilters: (next: Filters) => void;
  onChangeWeights: (next: Weights) => void;
}) {
  return (
    <Card>
      <div style={{ fontWeight: 700, marginBottom: 10 }}>Filtros</div>

      <div style={{ display: "grid", gap: 10 }}>
        <div>
          <Label>Entrega (año)</Label>
          <Select
            value={filters.deliveryYear ?? ""}
            onChange={(e) => onChangeFilters({ ...filters, deliveryYear: e.target.value ? Number(e.target.value) : undefined })}
          >
            <option value="">(cualquiera)</option>
            <option value="2025">2025</option>
            <option value="2026">2026</option>
            <option value="2027">2027</option>
          </Select>
        </div>

        <div>
          <Label>Dormitorios mínimos</Label>
          <Select
            value={filters.bedroomsMin ?? ""}
            onChange={(e) => onChangeFilters({ ...filters, bedroomsMin: e.target.value ? Number(e.target.value) : undefined })}
          >
            <option value="">(cualquiera)</option>
            <option value="1">1+</option>
            <option value="2">2+</option>
            <option value="3">3+</option>
          </Select>
        </div>

        <div>
          <Label>Área mínima (m²)</Label>
          <Input
            type="number"
            min={0}
            value={filters.areaMin ?? ""}
            onChange={(e) => onChangeFilters({ ...filters, areaMin: e.target.value ? Number(e.target.value) : undefined })}
            placeholder="60"
          />
        </div>

        <div>
          <Label>Precio mínimo (USD)</Label>
          <Input
            type="number"
            min={0}
            value={filters.priceMin ?? ""}
            onChange={(e) => onChangeFilters({ ...filters, priceMin: e.target.value ? Number(e.target.value) : undefined })}
            placeholder="60000"
          />
        </div>

        <div>
          <Label>Precio máximo (USD)</Label>
          <Input
            type="number"
            min={0}
            value={filters.priceMax ?? ""}
            onChange={(e) => onChangeFilters({ ...filters, priceMax: e.target.value ? Number(e.target.value) : undefined })}
            placeholder="150000"
          />
        </div>

        <div>
          <Label>Distrito</Label>
          <Input
            value={filters.district ?? ""}
            onChange={(e) => onChangeFilters({ ...filters, district: e.target.value || null })}
            placeholder="Santiago de Surco"
          />
        </div>

        <div style={{ marginTop: 6, fontWeight: 700 }}>Pesos (opcional)</div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <div>
            <Label>Peso precio</Label>
            <Input
              type="number"
              step="0.05"
              min="0"
              max="1"
              value={weights.wPrice ?? ""}
              onChange={(e) => onChangeWeights({ ...weights, wPrice: e.target.value ? Number(e.target.value) : undefined })}
              placeholder="0.25"
            />
          </div>
          <div>
            <Label>Peso seguridad</Label>
            <Input
              type="number"
              step="0.05"
              min="0"
              max="1"
              value={weights.wSecurity ?? ""}
              onChange={(e) => onChangeWeights({ ...weights, wSecurity: e.target.value ? Number(e.target.value) : undefined })}
              placeholder="0.25"
            />
          </div>
          <div>
            <Label>Peso walkability</Label>
            <Input
              type="number"
              step="0.05"
              min="0"
              max="1"
              value={weights.wWalk ?? ""}
              onChange={(e) => onChangeWeights({ ...weights, wWalk: e.target.value ? Number(e.target.value) : undefined })}
              placeholder="0.25"
            />
          </div>
          <div>
            <Label>Peso acabados</Label>
            <Input
              type="number"
              step="0.05"
              min="0"
              max="1"
              value={weights.wFinishes ?? ""}
              onChange={(e) => onChangeWeights({ ...weights, wFinishes: e.target.value ? Number(e.target.value) : undefined })}
              placeholder="0.15"
            />
          </div>
        </div>
      </div>

      <div style={{ marginTop: 10, fontSize: 12, opacity: 0.7 }}>
        Tip: adapta estos campos a tus columnas reales en <code>typologies</code>.
      </div>
    </Card>
  );
}
