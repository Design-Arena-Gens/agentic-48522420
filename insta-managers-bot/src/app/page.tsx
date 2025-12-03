import BotChat from "@/components/bot-chat";
import CommentInbox from "@/components/comment-inbox";
import Hero from "@/components/hero";
import Insights from "@/components/insights";
import Scheduler from "@/components/scheduler";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-transparent pb-20">
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-10 sm:gap-12 sm:py-16 lg:px-10">
        <Hero />

        <div className="grid gap-6 lg:grid-cols-[1.7fr_1.3fr] xl:gap-8">
          <BotChat />
          <Insights />
        </div>

        <Scheduler />

        <CommentInbox />

        <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 px-8 py-12 text-slate-100 shadow-2xl backdrop-blur">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.45),transparent_60%)]" />
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <h2 className="text-2xl font-semibold">
                Ready to ship your next drop with full automation?
              </h2>
              <p className="mt-2 text-sm text-slate-200/80">
                Sync this workspace to Vercel, plug in the Instagram Graph API, and
                empower your team with a real-time command center.
              </p>
            </div>
            <div className="flex gap-3">
              <a
                className="inline-flex items-center justify-center rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400"
                href="https://vercel.com/templates?framework=next.js"
                target="_blank"
                rel="noreferrer"
              >
                Duplicate to workspace
              </a>
              <a
                className="inline-flex items-center justify-center rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-white/90 transition hover:border-indigo-200 hover:text-white"
                href="mailto:team@instamanagers.bot"
              >
                Request managed setup
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
