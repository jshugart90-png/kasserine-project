"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BrandMark } from "@/components/landing/brand-mark";
import {
  createConversation,
  getConversations,
  getMessages,
} from "@/lib/coach-actions";
import type { CoachMessage, ConversationSummary } from "@/lib/coach-types";
import { ConversationSidebar } from "./conversation-sidebar";

const ACTIVE_CONVERSATION_KEY = "kasserine:activeConversation";

type LocalMessage = CoachMessage & { optimistic?: boolean };

function TypingIndicator() {
  return (
    <div className="flex items-start gap-3 px-7 py-2">
      <BrandMark className="mt-1 h-[18px] w-[18px] shrink-0 opacity-80" />
      <div
        className="flex items-center gap-1.5 py-3"
        aria-label="Coach is typing"
      >
        <span className="coach-typing-dot h-1.5 w-1.5 rounded-full bg-brass/70" />
        <span className="coach-typing-dot h-1.5 w-1.5 rounded-full bg-brass/70" />
        <span className="coach-typing-dot h-1.5 w-1.5 rounded-full bg-brass/70" />
      </div>
    </div>
  );
}

function CoachBubble({ content }: { content: string }) {
  return (
    <div className="flex items-start gap-3 px-7 py-3">
      <BrandMark className="mt-1.5 h-[18px] w-[18px] shrink-0 opacity-90" />
      <p className="max-w-[min(42rem,85%)] font-serif text-[1.15rem] leading-[1.55] text-bone">
        {content}
      </p>
    </div>
  );
}

function UserBubble({ content }: { content: string }) {
  return (
    <div className="flex justify-end px-7 py-2">
      <div className="max-w-[min(36rem,85%)] rounded-sm bg-slate px-4 py-3 text-[15.5px] leading-relaxed text-bone">
        {content}
      </div>
    </div>
  );
}

export function CoachShell() {
  const [conversations, setConversations] = useState<ConversationSummary[]>([]);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [messages, setMessages] = useState<LocalMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSwitching, setIsSwitching] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [retryContent, setRetryContent] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const initRef = useRef(false);

  const refreshConversations = useCallback(async () => {
    const list = await getConversations();
    setConversations(list);
    return list;
  }, []);

  const selectConversation = useCallback(
    async (id: string) => {
      if (isStreaming || id === conversationId) {
        setSidebarOpen(false);
        return;
      }

      setIsSwitching(true);
      setError(null);
      setRetryContent(null);
      setSidebarOpen(false);

      try {
        const loaded = await getMessages(id);
        sessionStorage.setItem(ACTIVE_CONVERSATION_KEY, id);
        setConversationId(id);
        setMessages(loaded);
      } catch {
        setError("Could not load that session.");
      } finally {
        setIsSwitching(false);
      }
    },
    [conversationId, isStreaming],
  );

  const startNewSession = useCallback(async () => {
    if (isStreaming) return;

    setIsSwitching(true);
    setError(null);
    setRetryContent(null);
    setSidebarOpen(false);

    try {
      const created = await createConversation();
      const now = new Date().toISOString();
      const summary: ConversationSummary = {
        id: created.conversationId,
        title: "New session",
        last_active: now,
        created_at: now,
      };

      sessionStorage.setItem(ACTIVE_CONVERSATION_KEY, created.conversationId);
      setConversations((prev) => [
        summary,
        ...prev.filter((c) => c.id !== created.conversationId),
      ]);
      setConversationId(created.conversationId);
      setMessages(created.messages);
    } catch {
      setError("Could not start a new session.");
    } finally {
      setIsSwitching(false);
    }
  }, [isStreaming]);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, scrollToBottom]);

  useEffect(() => {
    if (initRef.current) return;
    initRef.current = true;

    async function init() {
      try {
        const list = await refreshConversations();
        const savedId = sessionStorage.getItem(ACTIVE_CONVERSATION_KEY);
        const initialId =
          savedId && list.some((c) => c.id === savedId)
            ? savedId
            : (list[0]?.id ?? null);

        if (initialId) {
          const loaded = await getMessages(initialId);
          sessionStorage.setItem(ACTIVE_CONVERSATION_KEY, initialId);
          setConversationId(initialId);
          setMessages(loaded);
          return;
        }

        const created = await createConversation();
        const now = new Date().toISOString();
        sessionStorage.setItem(
          ACTIVE_CONVERSATION_KEY,
          created.conversationId,
        );
        setConversations([
          {
            id: created.conversationId,
            title: "New session",
            last_active: now,
            created_at: now,
          },
        ]);
        setConversationId(created.conversationId);
        setMessages(created.messages);
      } catch {
        setError("Could not start a session.");
      } finally {
        setIsLoading(false);
      }
    }

    void init();
  }, [refreshConversations]);

  const adjustTextareaHeight = useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 200)}px`;
  }, []);

  useEffect(() => {
    adjustTextareaHeight();
  }, [input, adjustTextareaHeight]);

  const sendMessage = useCallback(
    async (content: string) => {
      if (!conversationId || isStreaming || !content.trim()) return;

      setError(null);
      setRetryContent(null);

      const trimmed = content.trim();
      const userMessageId = `temp-user-${Date.now()}`;
      const optimisticUser: LocalMessage = {
        id: userMessageId,
        role: "user",
        content: trimmed,
        created_at: new Date().toISOString(),
        optimistic: true,
      };

      setMessages((prev) => [...prev, optimisticUser]);
      setInput("");
      setIsStreaming(true);
      setIsTyping(true);

      const coachMessageId = `temp-assistant-${Date.now()}`;
      let coachStarted = false;
      let accumulated = "";

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ conversationId, content: trimmed }),
        });

        if (!res.ok || !res.body) {
          throw new Error("Request failed");
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          if (!chunk) continue;

          if (!coachStarted) {
            setIsTyping(false);
            coachStarted = true;
            setMessages((prev) => [
              ...prev,
              {
                id: coachMessageId,
                role: "assistant",
                content: "",
                created_at: new Date().toISOString(),
                optimistic: true,
              },
            ]);
          }

          accumulated += chunk;
          const text = accumulated;
          setMessages((prev) =>
            prev.map((message) =>
              message.id === coachMessageId
                ? { ...message, content: text }
                : message,
            ),
          );
        }

        const tail = decoder.decode();
        if (tail) {
          accumulated += tail;
          const text = accumulated;
          setMessages((prev) =>
            prev.map((message) =>
              message.id === coachMessageId
                ? { ...message, content: text }
                : message,
            ),
          );
        }

        void refreshConversations();
      } catch {
        setMessages((prev) =>
          prev.filter(
            (message) =>
              message.id !== userMessageId && message.id !== coachMessageId,
          ),
        );
        setIsTyping(false);
        setError("Something went wrong. Couldn't reach the coach.");
        setRetryContent(trimmed);
      } finally {
        setIsStreaming(false);
      }
    },
    [conversationId, isStreaming, refreshConversations],
  );

  function handleKeyDown(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void sendMessage(input);
    }
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    void sendMessage(input);
  }

  const chatBusy = isLoading || isSwitching;

  return (
    <div className="flex min-h-0 flex-1">
      <ConversationSidebar
        conversations={conversations}
        activeConversationId={conversationId}
        isStreaming={isStreaming}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onNewSession={() => void startNewSession()}
        onSelectConversation={(id) => void selectConversation(id)}
      />

      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <div className="flex items-center justify-between border-b border-[var(--line)] px-4 py-4 md:px-7">
          <div className="min-w-0">
            <p className="font-mono text-[11px] tracking-[0.2em] text-brass uppercase">
              Session
            </p>
            <h1 className="mt-1 truncate font-serif text-2xl font-medium text-bone">
              {conversations.find((c) => c.id === conversationId)?.title ??
                "Your coach"}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="ml-3 shrink-0 rounded-sm border border-[var(--line)] px-3 py-2 font-mono text-[11px] tracking-[0.08em] text-bone/70 uppercase md:hidden"
          >
            Sessions
          </button>
        </div>

        {chatBusy ? (
          <div className="flex flex-1 items-center justify-center">
            <p className="font-mono text-xs tracking-[0.18em] text-bone/45 uppercase">
              {isLoading ? "Opening session…" : "Loading session…"}
            </p>
          </div>
        ) : (
          <>
            <div className="min-h-0 flex-1 overflow-y-auto py-6">
              {messages.map((message) =>
                message.role === "assistant" ? (
                  <CoachBubble key={message.id} content={message.content} />
                ) : (
                  <UserBubble key={message.id} content={message.content} />
                ),
              )}
              {isTyping && <TypingIndicator />}
              {error && (
                <p className="px-7 py-3 text-center font-mono text-[13px] text-brass">
                  {error}{" "}
                  {retryContent && (
                    <button
                      type="button"
                      className="underline decoration-brass/50 underline-offset-2 hover:text-brass-bright"
                      onClick={() => void sendMessage(retryContent)}
                      disabled={isStreaming}
                    >
                      Try again
                    </button>
                  )}
                </p>
              )}
              <div ref={messagesEndRef} />
            </div>

            <form
              onSubmit={handleSubmit}
              className="border-t border-[var(--line)] bg-ink px-4 py-4 md:px-7"
            >
              <div className="mx-auto flex max-w-3xl items-end gap-3">
                <textarea
                  ref={textareaRef}
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="What's on your mind?"
                  rows={1}
                  disabled={isStreaming || !conversationId}
                  className="max-h-[200px] min-h-[48px] flex-1 resize-none rounded-sm border border-[var(--line)] bg-slate px-4 py-3 text-[15.5px] leading-relaxed text-bone placeholder:text-bone/35 focus:border-brass focus:outline-none disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={isStreaming || !input.trim() || !conversationId}
                  className="shrink-0 rounded-sm border border-brass px-5 py-3 font-mono text-[12.5px] tracking-[0.08em] text-brass transition-colors hover:bg-brass hover:text-ink disabled:cursor-not-allowed disabled:border-[var(--line)] disabled:text-bone/35 disabled:hover:bg-transparent"
                >
                  Send
                </button>
              </div>
              <p className="mx-auto mt-2 max-w-3xl font-mono text-[11px] tracking-[0.06em] text-bone/35">
                Enter to send · Shift+Enter for a new line
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
