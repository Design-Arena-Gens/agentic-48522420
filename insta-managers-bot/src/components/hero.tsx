export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-purple-600 via-fuchsia-600 to-rose-500 px-8 py-16 text-white shadow-xl ring-1 ring-black/5">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.35),transparent_55%)]" />
      <div className="mx-auto max-w-3xl text-center">
        <p className="inline-flex items-center rounded-full bg-white/10 px-4 py-1 text-sm font-medium uppercase tracking-[0.2em]">
          Insta Managers Bot
        </p>
        <h1 className="mt-6 text-4xl font-semibold leading-tight sm:text-5xl">
          Automate your Instagram playbook with an AI co-pilot built for social
          managers.
        </h1>
        <p className="mt-5 text-lg text-white/85 sm:text-xl">
          Plan smarter content, triage engagement, and surface campaign
          insights—all in one workspace ready to deploy on Vercel.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-sm font-medium sm:text-base">
          <span className="rounded-full bg-white/20 px-5 py-2">
            🚀 Inbox automation
          </span>
          <span className="rounded-full bg-white/20 px-5 py-2">
            📅 Smart scheduling
          </span>
          <span className="rounded-full bg-white/20 px-5 py-2">
            📊 Growth playbooks
          </span>
        </div>
      </div>
    </section>
  );
}
