export type TypologyRow = {
  id: string;
  project_id: string;

  // Identidad
  project_code: string;     // ej: MATERA
  project_name: string;     // ej: Matera
  district: string | null;
  delivery_year: number | null;

  // Filtros base
  bedrooms: number | null;
  bathrooms: number | null;
  area_m2: number | null;
  price_usd: number | null;

  // Amenidades / flags
  parking_available: boolean | null;
  storage_available: boolean | null;
  near_park: boolean | null;
  near_transport: boolean | null;

  // Features para score (0..1 idealmente)
  walkability_score: number | null;
  security_score: number | null;
  finishes_score: number | null;
  sunlight_score: number | null;

  // Calculado
  score?: number;
};
