import "server-only";

import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function setProfileSubscription(
  clerkUserId: string,
  isSubscribed: boolean,
  stripeCustomerId?: string | null,
) {
  const supabase = createSupabaseServerClient();

  const updates: {
    is_subscribed: boolean;
    stripe_customer_id?: string | null;
  } = { is_subscribed: isSubscribed };

  if (stripeCustomerId !== undefined) {
    updates.stripe_customer_id = stripeCustomerId;
  }

  const { error } = await supabase
    .from("profiles")
    .update(updates)
    .eq("clerk_user_id", clerkUserId);

  if (error) {
    throw new Error(`Failed to update subscription: ${error.message}`);
  }
}

export async function setProfileSubscriptionByCustomerId(
  stripeCustomerId: string,
  isSubscribed: boolean,
) {
  const supabase = createSupabaseServerClient();

  const { error } = await supabase
    .from("profiles")
    .update({ is_subscribed: isSubscribed })
    .eq("stripe_customer_id", stripeCustomerId);

  if (error) {
    throw new Error(`Failed to update subscription: ${error.message}`);
  }
}

export function isSubscriptionActive(status: string): boolean {
  return status === "active" || status === "trialing";
}
