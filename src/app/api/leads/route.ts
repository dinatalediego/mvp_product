import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase/server";

// Nota: este schema refleja tu SQL borrador (leads)
// Ajusta/expande según necesites.
const LeadSchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(5),
  email: z.string().email(),
  source: z.string().optional(),
  district: z.string().optional(),
  budget_usd: z.coerce.number().optional(),
  bedrooms: z.string().optional(),
  timeline: z.string().optional(),
  notes: z.string().optional(),
  utm: z.record(z.any()).optional(),

  filters: z.record(z.any()).optional(),
  weights: z.record(z.any()).optional(),
});

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = LeadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_payload", details: parsed.error.flatten() }, { status: 400 });
  }

  const supabase = supabaseServer();

  // 1) Insert lead
  const leadPayload = {
    source: parsed.data.source ?? "landing",
    status: "new",
    company: null,
    role: null,
    name: parsed.data.name,
    phone: parsed.data.phone,
    email: parsed.data.email,
    district: parsed.data.district ?? null,
    budget_usd: parsed.data.budget_usd ?? null,
    bedrooms: parsed.data.bedrooms ?? null,
    timeline: parsed.data.timeline ?? null,
    notes: parsed.data.notes ?? null,
    utm: parsed.data.utm ?? null,
  };

  const ins = await supabase.from("leads").insert(leadPayload).select("id").single();
  if (ins.error) {
    return NextResponse.json({ error: "lead_insert_failed", details: ins.error.message }, { status: 500 });
  }
  const leadId = ins.data.id as string;

  // 2) Recomendación snapshot (MVP): guardamos filtros/pesos como JSON.
  // En producción: recalcular recomendación aquí y guardar topN real.
  const snapshot = {
    lead_id: leadId,
    top_project_code: null,
    top_score: null,
    recommendations: {
      note: "MVP snapshot. En producción: recalcular y guardar Top-N real.",
      filters: parsed.data.filters ?? {},
      weights: parsed.data.weights ?? {},
      generated_at: new Date().toISOString(),
    },
  };

  const reco = await supabase.from("lead_recommendations").insert(snapshot);
  if (reco.error) {
    return NextResponse.json({ error: "snapshot_insert_failed", details: reco.error.message }, { status: 500 });
  }

  // 3) Evento
  const ev = await supabase.from("events").insert({
    ts_utc: new Date().toISOString(),
    name: "lead_created",
    props: { lead_id: leadId, source: leadPayload.source },
  });

  if (ev.error) {
    // No bloquea el flujo
  }

  return NextResponse.json({ ok: true, lead_id: leadId });
}
