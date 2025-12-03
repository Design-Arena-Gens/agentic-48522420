"use client";

import { useMemo, useState } from "react";

type ChatMessage = {
  id: string;
  role: "user" | "bot";
  content: string;
};

const suggestionPrompts = [
  "Draft a caption for our upcoming product drop",
  "How should I respond to a frustrated customer?",
  "What hashtags should I pair with eco-friendly content?",
  "Summarize this week's performance highlights",
];

function generateBotResponse(input: string) {
  const message = input.toLowerCase();

  if (message.includes("schedule") || message.includes("best time")) {
    return [
      "Here is the optimal posting grid based on your last 90 days:",
      "• Mon & Wed at 11:00 AM — reels with energetic hooks.",
      "• Fri at 4:30 PM — carousel recaps to drive saves.",
      "• Sun at 7:45 PM — community spotlight post to grow sentiment.",
      "Need me to drop these into the calendar?",
    ].join("\n");
  }

  if (message.includes("caption") || message.includes("copy")) {
    return [
      "Try this high-converting caption formula:",
      "Hook: “Behind the scenes of how we launch every campaign in 48 hours.”",
      "Value: Bullet two actionable takeaways. Keep each under 12 words.",
      "CTA: Ask followers to comment their go-to productivity ritual.",
      "Hashtags: #CreatorOps #GrowthPlaybook #InstaManagers",
    ].join("\n");
  }

  if (message.includes("respond") || message.includes("dm")) {
    return [
      "Contextual DM playbook:",
      "1. Mirror the customer's sentiment within the first sentence.",
      "2. Offer a concise resolution path with one next action.",
      "3. End with a proactive follow-up such as “Can I send you a sneak peek?”",
      "Want me to auto-tag similar conversations as priority?",
    ].join("\n");
  }

  if (message.includes("analytics") || message.includes("performance")) {
    return [
      "Weekly rundown:",
      "• Reach up 18.4% driven by reels saves (+42%).",
      "• Carousels generated 2.1x more profile taps than static posts.",
      "• Audience is 61% creators, 39% brand marketers. Peak activity at 6 PM UTC.",
      "Recommendation: run a live Q&A Tuesday to capitalize on rising creator engagement.",
    ].join("\n");
  }

  if (message.includes("hashtag")) {
    return [
      "High-signal hashtags:",
      "Primary: #CreatorOps #SocialPilot #InstaManagers",
      "Secondary: #ReelGrowth #InboxZeroChallenge #RetentionMarketing",
      "Add geo-modifiers when spotlighting partners (e.g., #NYCMarketing).",
    ].join("\n");
  }

  if (message.includes("idea") || message.includes("content")) {
    return [
      "Here are three swipe-worthy concepts:",
      "• “Day in the life of an IG manager” POV reel.",
      "• Carousel: “5 automations saving us 9 hours a week.”",
      "• Live collab with your power users—capture testimonials as clips for stories.",
    ].join("\n");
  }

  return [
    "I can help with scheduling, captions, analytics, and inbox automation.",
    "Ask me for content ideas, hashtag sets, or how to handle tricky DMs!",
  ].join("\n");
}

export default function BotChat() {
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: crypto.randomUUID(),
      role: "bot",
      content:
        "Hey strategist 👋 I'm your Insta Managers copilot. Drop a prompt and I'll pull playbooks, captions, or scheduling advice.",
    },
  ]);
  const [draft, setDraft] = useState("");

  const reversedMessages = useMemo(() => [...messages].reverse(), [messages]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!draft.trim()) {
      return;
    }

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: draft.trim(),
    };

    const botMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "bot",
      content: generateBotResponse(draft.trim()),
    };

    setMessages((prev) => [...prev, userMessage, botMessage]);
    setDraft("");
  };

  const handleSuggestionClick = (suggestion: string) => {
    setDraft(suggestion);
  };

  return (
    <section className="flex flex-col gap-3 rounded-xl border border-white/10 bg-slate-900/70 p-6 text-white shadow-lg backdrop-blur">
      <header className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold">Inbox Playbooks Copilot</h2>
        <p className="text-sm text-slate-200/80">
          Automate DM replies, influencer reach-outs, and community followups.
        </p>
      </header>

      <div className="flex flex-wrap gap-2">
        {suggestionPrompts.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium text-slate-100 transition hover:bg-white/20"
            onClick={() => handleSuggestionClick(suggestion)}
          >
            {suggestion}
          </button>
        ))}
      </div>

      <div className="relative flex h-72 flex-col-reverse gap-4 overflow-hidden rounded-lg border border-white/10 bg-slate-950/70 p-4">
        <div className="flex flex-1 flex-col gap-3 overflow-y-auto pr-2">
          {reversedMessages.map((message) => (
            <article
              key={message.id}
              className={`w-fit max-w-full whitespace-pre-line rounded-2xl px-4 py-2 text-sm leading-relaxed ${
                message.role === "bot"
                  ? "bg-indigo-500/30 text-indigo-50"
                  : "ml-auto bg-emerald-400/20 text-emerald-100"
              }`}
            >
              {message.content}
            </article>
          ))}
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 p-2"
      >
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Ask for copy, scheduling advice, or engagement workflows…"
          className="flex-1 bg-transparent text-sm text-slate-100 placeholder:text-slate-400 focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-md bg-emerald-500 px-4 py-1.5 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-400"
        >
          Send
        </button>
      </form>
    </section>
  );
}
