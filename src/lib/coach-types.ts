export const COACH_OPENING_MESSAGE =
  "Before we get into it — what's the situation you're carrying right now? Tell it to me the way it actually feels, not the tidied-up version.";

export type CoachMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  created_at: string;
};

export type ConversationSummary = {
  id: string;
  title: string;
  last_active: string;
  created_at: string;
};
