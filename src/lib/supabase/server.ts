import { createClient } from "@supabase/supabase-js";
import { env } from "@/config/env";

// Client server-side con Service Role (NO exponer al navegador)
export function supabaseServer() {
  return createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);
}

// Client server-side con ANON (para lectura)
export function supabaseServerAnon() {
  return createClient(env.SUPABASE_URL, env.SUPABASE_ANON_KEY);
}
