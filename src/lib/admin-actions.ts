"use server";

import { auth } from "@clerk/nextjs/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export type AdminMetrics = {
  seatLimit: number;
  seatsUsed: number;
  weeklyActiveUsers: number;
  sessionsThisMonth: number;
};

function startOfMonthIso(): string {
  const date = new Date();
  date.setDate(1);
  date.setHours(0, 0, 0, 0);
  return date.toISOString();
}

function sevenDaysAgoIso(): string {
  return new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
}

/**
 * Returns aggregate adoption counts for the signed-in admin's organization.
 * Never selects or returns message content, conversation titles, or other session data.
 */
export async function getAdminMetrics(): Promise<AdminMetrics> {
  const { userId, orgId: clerkOrgId, orgRole } = await auth();

  if (!userId || orgRole !== "org:admin" || !clerkOrgId) {
    throw new Error("Forbidden");
  }

  const supabase = createSupabaseServerClient();

  const { data: organization, error: organizationError } = await supabase
    .from("organizations")
    .select("id, seat_limit")
    .eq("clerk_org_id", clerkOrgId)
    .single();

  if (organizationError || !organization) {
    throw new Error("Organization not found");
  }

  const { data: members, error: membersError } = await supabase
    .from("profiles")
    .select("clerk_user_id")
    .eq("org_id", organization.id);

  if (membersError) {
    throw new Error(membersError.message);
  }

  const memberIds = (members ?? []).map((member) => member.clerk_user_id);

  if (memberIds.length === 0) {
    return {
      seatLimit: organization.seat_limit ?? 100,
      seatsUsed: 0,
      weeklyActiveUsers: 0,
      sessionsThisMonth: 0,
    };
  }

  const { data: memberConversations, error: conversationsError } =
    await supabase
      .from("conversations")
      .select("id, user_id, created_at")
      .in("user_id", memberIds);

  if (conversationsError) {
    throw new Error(conversationsError.message);
  }

  const conversations = memberConversations ?? [];
  const seatsUsed = new Set(conversations.map((row) => row.user_id)).size;

  const monthStart = startOfMonthIso();
  const sessionsThisMonth = conversations.filter(
    (row) => row.created_at >= monthStart,
  ).length;

  const conversationIds = conversations.map((row) => row.id);
  let weeklyActiveUsers = 0;

  if (conversationIds.length > 0) {
    const { data: recentMessages, error: messagesError } = await supabase
      .from("messages")
      .select("conversation_id")
      .in("conversation_id", conversationIds)
      .gte("created_at", sevenDaysAgoIso());

    if (messagesError) {
      throw new Error(messagesError.message);
    }

    const conversationOwner = new Map(
      conversations.map((row) => [row.id, row.user_id]),
    );

    const activeUserIds = new Set<string>();
    for (const message of recentMessages ?? []) {
      const ownerId = conversationOwner.get(message.conversation_id);
      if (ownerId) {
        activeUserIds.add(ownerId);
      }
    }

    weeklyActiveUsers = activeUserIds.size;
  }

  return {
    seatLimit: organization.seat_limit ?? 100,
    seatsUsed,
    weeklyActiveUsers,
    sessionsThisMonth,
  };
}
