"use server";

import { auth } from "@clerk/nextjs/server";
import {
  COACH_OPENING_MESSAGE,
  type CoachMessage,
  type ConversationSummary,
} from "@/lib/coach-types";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function createConversation(): Promise<{
  conversationId: string;
  messages: CoachMessage[];
}> {
  const { userId } = await auth();
  if (!userId) {
    throw new Error("Unauthorized");
  }

  const supabase = createSupabaseServerClient();

  const { data: conversation, error: conversationError } = await supabase
    .from("conversations")
    .insert({ user_id: userId })
    .select("id")
    .single();

  if (conversationError || !conversation) {
    throw new Error(
      conversationError?.message ?? "Failed to create conversation",
    );
  }

  const { data: message, error: messageError } = await supabase
    .from("messages")
    .insert({
      conversation_id: conversation.id,
      role: "assistant",
      content: COACH_OPENING_MESSAGE,
    })
    .select("id, role, content, created_at")
    .single();

  if (messageError || !message) {
    throw new Error(messageError?.message ?? "Failed to create opening message");
  }

  return {
    conversationId: conversation.id,
    messages: [message as CoachMessage],
  };
}

export async function getMessages(
  conversationId: string,
): Promise<CoachMessage[]> {
  const { userId } = await auth();
  if (!userId) {
    throw new Error("Unauthorized");
  }

  const supabase = createSupabaseServerClient();

  const { data: conversation } = await supabase
    .from("conversations")
    .select("id, user_id")
    .eq("id", conversationId)
    .single();

  if (!conversation || conversation.user_id !== userId) {
    throw new Error("Forbidden");
  }

  const { data: messages, error } = await supabase
    .from("messages")
    .select("id, role, content, created_at")
    .eq("conversation_id", conversationId)
    .order("created_at", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return (messages ?? []) as CoachMessage[];
}

export async function getConversations(): Promise<ConversationSummary[]> {
  const { userId } = await auth();
  if (!userId) {
    throw new Error("Unauthorized");
  }

  const supabase = createSupabaseServerClient();

  const { data, error } = await supabase
    .from("conversations")
    .select("id, title, last_active, created_at")
    .eq("user_id", userId)
    .order("last_active", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as ConversationSummary[];
}
