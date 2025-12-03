"use client";

import { useState } from "react";

type CommentStatus = "open" | "priority" | "resolved";

type InboxComment = {
  id: string;
  author: string;
  handle: string;
  message: string;
  status: CommentStatus;
  source: "DM" | "Comment";
  postedAt: string;
};

const seedComments: InboxComment[] = [
  {
    id: "1",
    author: "Lina from CreatorOps",
    handle: "@creatorlina",
    message: "Loved the automation breakdown—can we collab on a live workshop?",
    status: "priority",
    source: "DM",
    postedAt: "2h ago",
  },
  {
    id: "2",
    author: "Marcus | GrowthLabs",
    handle: "@growthlabs",
    message: "How do you measure the ROI of story polls? Curious about benchmarks.",
    status: "open",
    source: "Comment",
    postedAt: "5h ago",
  },
  {
    id: "3",
    author: "Jules from ReelsClub",
    handle: "@reelsclub",
    message: "We implemented the CTA tweak you suggested—clicks doubled!",
    status: "resolved",
    source: "DM",
    postedAt: "1d ago",
  },
];

const statusStyles: Record<CommentStatus, string> = {
  open: "text-amber-600 bg-amber-50 border-amber-200",
  priority: "text-rose-600 bg-rose-50 border-rose-200",
  resolved: "text-emerald-600 bg-emerald-50 border-emerald-200",
};

export default function CommentInbox() {
  const [comments, setComments] = useState(seedComments);
  const [filter, setFilter] = useState<CommentStatus | "all">("all");

  const filtered = comments.filter(
    (comment) => filter === "all" || comment.status === filter
  );

  const updateStatus = (id: string, status: CommentStatus) => {
    setComments((prev) =>
      prev.map((comment) =>
        comment.id === id
          ? {
              ...comment,
              status,
            }
          : comment
      )
    );
  };

  return (
    <section className="flex flex-col gap-4 rounded-xl border border-slate-200/40 bg-white p-6 shadow-xl shadow-slate-900/5">
      <header className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Inbox triage</h2>
          <p className="text-sm text-slate-500">
            Route comments and DMs without leaving your workflow.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {(["all", "open", "priority", "resolved"] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilter(status)}
              className={`rounded-full border px-3 py-1 text-xs font-semibold capitalize transition ${
                filter === status
                  ? "border-indigo-500 bg-indigo-100 text-indigo-600"
                  : "border-slate-200 bg-slate-100 text-slate-600 hover:border-indigo-200 hover:text-indigo-500"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </header>

      <ul className="space-y-3">
        {filtered.map((comment) => (
          <li
            key={comment.id}
            className="rounded-xl border border-slate-200/70 bg-slate-50 px-4 py-4 text-sm text-slate-700"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="font-semibold text-slate-900">
                  {comment.author}{" "}
                  <span className="text-xs font-medium text-slate-500">
                    ({comment.handle})
                  </span>
                </p>
                <p className="text-xs text-slate-500">
                  {comment.source} · {comment.postedAt}
                </p>
              </div>
              <span
                className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${statusStyles[comment.status]}`}
              >
                {comment.status}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              {comment.message}
            </p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
              <button
                type="button"
                onClick={() => updateStatus(comment.id, "priority")}
                className="rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-rose-600 transition hover:bg-rose-100"
              >
                Flag priority
              </button>
              <button
                type="button"
                onClick={() => updateStatus(comment.id, "resolved")}
                className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-emerald-600 transition hover:bg-emerald-100"
              >
                Mark resolved
              </button>
              <button
                type="button"
                onClick={() => updateStatus(comment.id, "open")}
                className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-amber-600 transition hover:bg-amber-100"
              >
                Re-open
              </button>
            </div>
          </li>
        ))}
      </ul>
      {filtered.length === 0 ? (
        <p className="rounded-lg border border-dashed border-slate-300 bg-white px-4 py-6 text-center text-sm text-slate-500">
          Inbox zero! New messages will land here automatically.
        </p>
      ) : null}
    </section>
  );
}
