import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseServerAnon } from "@/lib/supabase/server";
import type { TypologyRow } from "@/types/typology";
import { applyScoring } from "@/lib/recommend/build";

const FiltersSchema = z.object({
  deliveryYear: z.number().optional(),
  bedroomsMin: z.number().optional(),
  areaMin: z.number().optional(),
  priceMin: z.number().optional(),
  priceMax: z.number().optional(),
  district: z.string().nullable().optional(),
  amenities: z.array(z.string()).optional(),
});

const WeightsSchema = z.object({
  wPrice: z.number().optional(),
  wWalk: z.number().optional(),
  wSecurity: z.number().optional(),
  wFinishes: z.number().optional(),
  wSunlight: z.number().optional(),
});

const PayloadSchema = z.object({
  filters: FiltersSchema,
  weights: WeightsSchema,
});

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = PayloadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_payload", details: parsed.error.flatten() }, { status: 400 });
  }

  const { filters, weights } = parsed.data;

  // ✅ Query a Supabase:
  // Este MVP asume que tienes una vista o select que expone campos del proyecto junto a tipologías.
  // Si tu esquema difiere, adapta aquí:
  // - Opción A: crear VIEW en Postgres (recomendado) `public.typologies_view`
  // - Opción B: select con relación: `typologies.select("..., projects(...)")` y mapear.

  const supabase = supabaseServerAnon();

  // Preferencia: VIEW para simplificar mapping del frontend
  const q = supabase
    .from("typologies_view")
    .select("*")
    .limit(200);

  // Hard filters (sobre columnas)
  if (filters.deliveryYear) q.eq("delivery_year", filters.deliveryYear);
  if (filters.bedroomsMin != null) q.gte("bedrooms", filters.bedroomsMin);
  if (filters.areaMin != null) q.gte("area_m2", filters.areaMin);
  if (filters.priceMin != null) q.gte("price_usd", filters.priceMin);
  if (filters.priceMax != null) q.lte("price_usd", filters.priceMax);
  if (filters.district) q.ilike("district", `%${filters.district}%`);

  // Amenities hard filters (ejemplos)
  if (filters.amenities?.includes("parking")) q.eq("parking_available", true);
  if (filters.amenities?.includes("near_park")) q.eq("near_park", true);

  const { data, error } = await q;
  if (error) {
    return NextResponse.json({ error: "supabase_query_failed", details: error.message }, { status: 500 });
  }

  const rows = (data ?? []) as TypologyRow[];
  const scored = applyScoring(rows, filters, weights);

  return NextResponse.json({ rows: scored });
}
