import { createClient } from "@supabase/supabase-js";

/**
 * Browser Supabase client (anon key).
 *
 * For Row Level Security to apply, requests must include a Clerk session token.
 * After enabling the Clerk ↔ Supabase integration in both dashboards, pass the
 * token via the `accessToken` option when creating the client, e.g.:
 *
 *   createClient(url, anonKey, {
 *     accessToken: () => session.getToken(),
 *   })
 *
 * Server routes should use createSupabaseServerClient() from ./server instead.
 */
export function createSupabaseBrowserClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY",
    );
  }

  return createClient(url, anonKey);
}
