"use client";

import type { ConversationSummary } from "@/lib/coach-types";
import { formatRelativeDate } from "@/lib/format-relative-date";

type ConversationSidebarProps = {
  conversations: ConversationSummary[];
  activeConversationId: string | null;
  isStreaming: boolean;
  isOpen: boolean;
  onClose: () => void;
  onNewSession: () => void;
  onSelectConversation: (conversationId: string) => void;
};

export function ConversationSidebar({
  conversations,
  activeConversationId,
  isStreaming,
  isOpen,
  onClose,
  onNewSession,
  onSelectConversation,
}: ConversationSidebarProps) {
  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Close session list"
          className="fixed inset-0 z-40 bg-ink/70 backdrop-blur-[2px] md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-[65px] bottom-0 left-0 z-50 flex w-[min(18rem,85vw)] flex-col border-r border-[var(--line)] bg-slate transition-transform duration-300 ease-out md:static md:top-auto md:z-auto md:w-72 md:shrink-0 md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="border-b border-[var(--line)] p-4">
          <button
            type="button"
            onClick={onNewSession}
            disabled={isStreaming}
            className="w-full rounded-sm border border-brass px-4 py-2.5 font-mono text-[12px] tracking-[0.08em] text-brass transition-colors hover:bg-brass hover:text-ink disabled:cursor-not-allowed disabled:opacity-50"
          >
            New session
          </button>
        </div>

        <nav className="min-h-0 flex-1 overflow-y-auto p-2">
          {conversations.length === 0 ? (
            <p className="px-3 py-4 font-mono text-[11px] tracking-[0.06em] text-bone/40">
              No sessions yet
            </p>
          ) : (
            <ul className="space-y-1">
              {conversations.map((conversation) => {
                const isActive = conversation.id === activeConversationId;

                return (
                  <li key={conversation.id}>
                    <button
                      type="button"
                      disabled={isStreaming}
                      onClick={() => onSelectConversation(conversation.id)}
                      className={`w-full rounded-sm px-3 py-3 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                        isActive
                          ? "bg-ink text-bone"
                          : "text-bone/78 hover:bg-ink/60 hover:text-bone"
                      }`}
                    >
                      <span className="block truncate text-[14px] leading-snug">
                        {conversation.title}
                      </span>
                      <span className="mt-1 block font-mono text-[10.5px] tracking-[0.06em] text-bone/40 uppercase">
                        {formatRelativeDate(conversation.last_active)}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </nav>
      </aside>
    </>
  );
}
