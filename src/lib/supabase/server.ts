import "server-only";

import { createClient } from "@supabase/supabase-js";

/**
 * Server-only Supabase client (service role key).
 *
 * WARNING: This client bypasses Row Level Security. It must NEVER be imported
 * by a client component. All queries must be scoped manually to the authenticated
 * Clerk user (e.g. filter by user_id = auth().userId).
 */
export function createSupabaseServerClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY",
    );
  }

  return createClient(url, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
