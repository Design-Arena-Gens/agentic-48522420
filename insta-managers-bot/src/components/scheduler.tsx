"use client";

import { useMemo, useState } from "react";

type PostType = "Reel" | "Carousel" | "Story" | "Static";

type ScheduledPost = {
  id: string;
  title: string;
  caption: string;
  publishAt: string;
  type: PostType;
};

const recommendedWindows = [
  { day: "Monday", time: "11:00 AM", rationale: "High save rate for reels" },
  { day: "Wednesday", time: "2:30 PM", rationale: "Peak midweek engagement" },
  { day: "Friday", time: "4:45 PM", rationale: "Weekend warm-up session" },
  { day: "Sunday", time: "7:40 PM", rationale: "Story taps surge +34%" },
];

const contentTemplates: Array<{ title: string; caption: string; type: PostType }> = [
  {
    title: "Creator Ops Breakdown",
    caption:
      "The 3-automation stack keeping our inbox under 5 minutes. Would you try this?",
    type: "Carousel",
  },
  {
    title: "Weekly Wins Reel",
    caption:
      "Swipe for the playbook that pushed us +18% reach this week. Save for later!",
    type: "Reel",
  },
  {
    title: "Community Shoutout",
    caption: "Tag your favorite social manager so we can feature them next week!",
    type: "Story",
  },
];

function createDefaultDate(dayOffset: number) {
  const date = new Date();
  date.setDate(date.getDate() + dayOffset);
  date.setHours(11);
  date.setMinutes(0);
  date.setSeconds(0);
  return date.toISOString().slice(0, 16);
}

export default function Scheduler() {
  const [title, setTitle] = useState("");
  const [caption, setCaption] = useState("");
  const [type, setType] = useState<PostType>("Reel");
  const [publishAt, setPublishAt] = useState(createDefaultDate(1));
  const [scheduled, setScheduled] = useState<ScheduledPost[]>(() =>
    contentTemplates.map((template, index) => ({
      id: crypto.randomUUID(),
      title: template.title,
      caption: template.caption,
      type: template.type,
      publishAt: createDefaultDate(index + 1),
    }))
  );

  const sortedSchedule = useMemo(
    () =>
      [...scheduled].sort(
        (a, b) => new Date(a.publishAt).getTime() - new Date(b.publishAt).getTime()
      ),
    [scheduled]
  );

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!title.trim() || !publishAt) {
      return;
    }

    const post: ScheduledPost = {
      id: crypto.randomUUID(),
      title: title.trim(),
      caption: caption.trim(),
      publishAt,
      type,
    };

    setScheduled((previous) => [...previous, post]);
    setTitle("");
    setCaption("");
    setType("Reel");
    setPublishAt(createDefaultDate(2));
  };

  const nextSlot = sortedSchedule.at(0);

  return (
    <section className="flex w-full flex-col gap-6 rounded-xl border border-slate-200/40 bg-white p-6 shadow-xl shadow-slate-900/5">
      <header className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold text-slate-900">Campaign Scheduler</h2>
        <p className="text-sm text-slate-500">
          Drop in new launches, drag timelines, and keep your content pipeline aligned
          with peak activity windows.
        </p>
      </header>

      {nextSlot ? (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
          Next publish slot:{" "}
          <span className="font-semibold">
            {new Date(nextSlot.publishAt).toLocaleString(undefined, {
              weekday: "long",
              hour: "numeric",
              minute: "2-digit",
            })}
          </span>{" "}
          — {nextSlot.title} ({nextSlot.type})
        </div>
      ) : null}

      <form
        onSubmit={handleSubmit}
        className="grid gap-4 rounded-xl border border-slate-200/60 bg-slate-50 p-4 sm:grid-cols-2"
      >
        <label className="flex flex-col gap-1 text-sm font-medium text-slate-600 sm:col-span-2">
          Content title
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-indigo-400 focus:outline-none"
            placeholder="Reel: 3 tricks for faster engagement reports"
            required
          />
        </label>

        <label className="flex flex-col gap-1 text-sm font-medium text-slate-600 sm:col-span-2">
          Caption draft
          <textarea
            value={caption}
            onChange={(event) => setCaption(event.target.value)}
            className="h-24 rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-indigo-400 focus:outline-none"
            placeholder="Hook, value bullet, CTA. Mention latest metric lift."
          />
        </label>

        <label className="flex flex-col gap-1 text-sm font-medium text-slate-600">
          Format
          <select
            value={type}
            onChange={(event) => setType(event.target.value as PostType)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-indigo-400 focus:outline-none"
          >
            <option value="Reel">Reel</option>
            <option value="Carousel">Carousel</option>
            <option value="Story">Story</option>
            <option value="Static">Static</option>
          </select>
        </label>

        <label className="flex flex-col gap-1 text-sm font-medium text-slate-600">
          Publish at
          <input
            type="datetime-local"
            value={publishAt}
            onChange={(event) => setPublishAt(event.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-indigo-400 focus:outline-none"
            required
          />
        </label>

        <div className="flex items-end sm:col-span-2">
          <button
            type="submit"
            className="w-full rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500"
          >
            Queue post
          </button>
        </div>
      </form>

      <div className="rounded-xl border border-slate-200/60">
        <div className="flex flex-wrap gap-4 border-b border-slate-200/60 bg-slate-100 px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-600">
          Recommended windows
        </div>
        <ul className="divide-y divide-slate-200/60">
          {recommendedWindows.map((window) => (
            <li key={window.day} className="flex items-center justify-between px-4 py-3 text-sm">
              <div>
                <p className="font-medium text-slate-900">
                  {window.day} · {window.time}
                </p>
                <p className="text-xs text-slate-500">{window.rationale}</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setPublishAt(() => {
                    const nextDate = new Date();
                    const targetDay = [
                      "Sunday",
                      "Monday",
                      "Tuesday",
                      "Wednesday",
                      "Thursday",
                      "Friday",
                      "Saturday",
                    ].indexOf(window.day);
                    const currentDay = nextDate.getDay();
                    let offset = targetDay - currentDay;
                    if (offset <= 0) {
                      offset += 7;
                    }
                    nextDate.setDate(nextDate.getDate() + offset);
                    const [hourString, minuteString] = window.time
                      .replace(" ", "")
                      .split(/[:APM]/)
                      .filter(Boolean);
                    let hour = Number(hourString);
                    const minute = Number(minuteString);
                    const isPM = window.time.toLowerCase().includes("pm");
                    if (isPM && hour !== 12) {
                      hour += 12;
                    }
                    if (!isPM && hour === 12) {
                      hour = 0;
                    }
                    nextDate.setHours(hour, minute, 0, 0);
                    return nextDate.toISOString().slice(0, 16);
                  })
                }
                className="rounded-lg border border-indigo-200 bg-white px-3 py-1 text-xs font-semibold text-indigo-600 shadow-sm transition hover:border-indigo-300 hover:text-indigo-500"
              >
                Schedule slot
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-xl border border-slate-200/60 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/60 px-4 py-3">
          <h3 className="text-sm font-semibold text-slate-700">Upcoming timeline</h3>
          <p className="text-xs text-slate-500">
            {sortedSchedule.length} scheduled · drag-and-drop in Notion syncs here
          </p>
        </div>
        <ul className="divide-y divide-slate-200/60">
          {sortedSchedule.map((post) => (
            <li key={post.id} className="grid gap-3 px-4 py-4 text-sm sm:grid-cols-6 sm:items-start">
              <div className="sm:col-span-2">
                <p className="font-semibold text-slate-900">{post.title}</p>
                <p className="text-xs uppercase tracking-wide text-indigo-500">
                  {post.type}
                </p>
              </div>
              <p className="text-xs text-slate-600 sm:col-span-3">{post.caption || "Draft caption pending"}</p>
              <p className="text-xs font-medium text-slate-500 sm:text-right">
                {new Date(post.publishAt).toLocaleString(undefined, {
                  weekday: "short",
                  month: "short",
                  day: "numeric",
                  hour: "numeric",
                  minute: "2-digit",
                })}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
