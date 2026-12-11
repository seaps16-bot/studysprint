import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Server-only module. Never import this from a client component:
// SUPABASE_SECRET_KEY must stay on the server (see GLM.md rules).
let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient {
  if (client) return client;

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) {
    throw new Error(
      "Missing SUPABASE_URL or SUPABASE_SECRET_KEY. Add them to .env.local (see docs/DEPLOYMENT.md)."
    );
  }

  client = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return client;
}
