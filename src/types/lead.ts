export type LeadPayload = {
  name: string;
  phone: string;
  email: string;

  source?: string;           // default: landing
  district?: string;
  budget_usd?: number;
  bedrooms?: string;
  timeline?: string;
  notes?: string;

  // Para snapshot / auditoría
  filters?: Record<string, unknown>;
  weights?: Record<string, unknown>;
  utm?: Record<string, unknown>;
};
