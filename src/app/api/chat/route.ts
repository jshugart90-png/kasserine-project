import Anthropic from "@anthropic-ai/sdk";
import { auth } from "@clerk/nextjs/server";
import { COACH_SYSTEM_PROMPT } from "@/lib/coach-prompt";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const anthropic = new Anthropic(); // reads ANTHROPIC_API_KEY from env

export async function POST(req: Request) {
  const { userId } = await auth();
  if (!userId) return new Response("Unauthorized", { status: 401 });

  const { conversationId, content } = await req.json();
  if (!conversationId || !content) {
    return new Response("Bad request", { status: 400 });
  }

  const supabase = createSupabaseServerClient();

  // 1. Verify the conversation belongs to this user (manual scoping; service role bypasses RLS)
  const { data: convo } = await supabase
    .from("conversations")
    .select("id, user_id, title")
    .eq("id", conversationId)
    .single();
  if (!convo || convo.user_id !== userId) {
    return new Response("Forbidden", { status: 403 });
  }

  // 2. Save the user's message
  await supabase.from("messages").insert({
    conversation_id: conversationId,
    role: "user",
    content,
  });

  // 3. If this is the first user message, set the conversation title from it
  if (convo.title === "New session") {
    await supabase
      .from("conversations")
      .update({ title: content.slice(0, 50) })
      .eq("id", conversationId);
  }

  // 4. Load the full history for context (server-side, not trusting the client)
  const { data: history } = await supabase
    .from("messages")
    .select("role, content")
    .eq("conversation_id", conversationId)
    .order("created_at", { ascending: true });

  // 5. Stream from Claude with the server-side system prompt
  const aStream = anthropic.messages.stream({
    model: "claude-sonnet-4-6",
    max_tokens: 1024,
    system: COACH_SYSTEM_PROMPT,
    messages: (history ?? []).map((m) => ({
      role: m.role as "user" | "assistant",
      content: m.content,
    })),
  });

  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    async start(controller) {
      aStream.on("text", (t) => controller.enqueue(encoder.encode(t)));
      aStream.on("error", (e) => controller.error(e));
      const final = await aStream.finalMessage();
      const text = final.content
        .filter((b) => b.type === "text")
        .map((b) => b.text)
        .join("\n");
      // 6. Save the coach's reply and bump last_active
      await supabase.from("messages").insert({
        conversation_id: conversationId,
        role: "assistant",
        content: text,
      });
      await supabase
        .from("conversations")
        .update({ last_active: new Date().toISOString() })
        .eq("id", conversationId);
      controller.close();
    },
  });

  return new Response(readable, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
