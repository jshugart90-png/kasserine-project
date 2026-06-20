import "server-only";

import { auth, clerkClient, currentUser } from "@clerk/nextjs/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export type Profile = {
  id: string;
  clerk_user_id: string;
  org_id: string | null;
  email: string | null;
  role: "leader" | "org_admin";
  is_subscribed: boolean;
  stripe_customer_id: string | null;
  created_at: string;
};

async function ensureOrganization(clerkOrgId: string): Promise<string> {
  const supabase = createSupabaseServerClient();

  const { data: existing } = await supabase
    .from("organizations")
    .select("id")
    .eq("clerk_org_id", clerkOrgId)
    .maybeSingle();

  if (existing) {
    return existing.id;
  }

  const client = await clerkClient();
  const clerkOrg = await client.organizations.getOrganization({
    organizationId: clerkOrgId,
  });

  const { data, error } = await supabase
    .from("organizations")
    .upsert(
      {
        clerk_org_id: clerkOrgId,
        name: clerkOrg.name,
      },
      { onConflict: "clerk_org_id" },
    )
    .select("id")
    .single();

  if (error) {
    throw new Error(`Failed to upsert organization: ${error.message}`);
  }

  return data.id;
}

/**
 * Ensures a profiles row exists for the signed-in Clerk user, syncing email,
 * organization membership, and role from Clerk on every call.
 */
export async function ensureProfile(): Promise<Profile> {
  const { userId, orgId: clerkOrgId, orgRole } = await auth();

  if (!userId) {
    throw new Error("ensureProfile called without an authenticated user");
  }

  const user = await currentUser();
  const email =
    user?.primaryEmailAddress?.emailAddress ??
    user?.emailAddresses[0]?.emailAddress ??
    null;

  const orgId = clerkOrgId ? await ensureOrganization(clerkOrgId) : null;
  const role: Profile["role"] =
    clerkOrgId && orgRole === "org:admin" ? "org_admin" : "leader";

  const supabase = createSupabaseServerClient();

  const { data, error } = await supabase
    .from("profiles")
    .upsert(
      {
        clerk_user_id: userId,
        email,
        org_id: orgId,
        role,
      },
      { onConflict: "clerk_user_id" },
    )
    .select(
      "id, clerk_user_id, org_id, email, role, is_subscribed, stripe_customer_id, created_at",
    )
    .single();

  if (error) {
    if (error.message.includes("Could not find the table")) {
      throw new Error(
        "Database tables are missing. Run sql/schema.sql in the Supabase SQL Editor, then reload.",
      );
    }
    throw new Error(`Failed to upsert profile: ${error.message}`);
  }

  return data as Profile;
}
