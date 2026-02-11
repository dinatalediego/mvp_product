import { createClient } from "@supabase/supabase-js";
import { env } from "@/config/env";

// Para lectura pública (select) desde cliente, si lo necesitas.
// En este MVP, preferimos server-side para recomendación.
export function supabaseBrowser() {
  return createClient(env.SUPABASE_URL, env.SUPABASE_ANON_KEY);
}
