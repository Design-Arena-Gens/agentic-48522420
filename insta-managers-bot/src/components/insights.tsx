const growthMetrics = [
  {
    label: "Follower velocity",
    value: "+1,254",
    delta: "+3.8%",
    caption: "Pulled from the last 7 days vs. prior period.",
  },
  {
    label: "Avg. reel watch time",
    value: "12.4s",
    delta: "+1.9s",
    caption: "Hook retention crossed the 40% mark on two clips.",
  },
  {
    label: "DM response time",
    value: "3m 12s",
    delta: "-54%",
    caption: "Automations closed 82% of new tickets instantly.",
  },
];

const campaignHighlights = [
  {
    title: "UGC sprint — Week 42",
    stat: "5.1x saves",
    description:
      "Community spotlights generated the most shares. Double down with a stitched recap reel.",
  },
  {
    title: "Launch runway",
    stat: "2.3x CTR",
    description:
      "Warm audiences who engaged with carousels convert 3.4x better on story CTAs.",
  },
  {
    title: "Creator partnerships",
    stat: "19 qualified intros",
    description:
      "Inbox automation triaged 47 influencer pitches. 19 matched your ICP.",
  },
];

const retentionBreakdown = [
  { segment: "Creators", percentage: 61, insight: "Long-form playbooks perform best." },
  { segment: "Brand marketers", percentage: 28, insight: "Carousel templates convert." },
  { segment: "Agencies", percentage: 11, insight: "DM automation saves 6h/week." },
];

export default function Insights() {
  return (
    <section className="grid gap-6 rounded-xl border border-slate-200/40 bg-gradient-to-br from-white via-slate-50 to-slate-100 p-6 shadow-xl shadow-slate-900/5 lg:grid-cols-3">
      <div className="lg:col-span-1">
        <h2 className="text-lg font-semibold text-slate-900">Growth intelligence</h2>
        <p className="mt-2 text-sm text-slate-600">
          Pull quick insights before standup. Numbers refresh hourly—pin the ones you need
          for deck exports.
        </p>
        <ul className="mt-6 space-y-4">
          {growthMetrics.map((metric) => (
            <li key={metric.label} className="rounded-xl border border-slate-200/70 bg-white px-4 py-3">
              <p className="text-xs uppercase tracking-wide text-slate-500">{metric.label}</p>
              <p className="mt-1 text-2xl font-semibold text-slate-900">{metric.value}</p>
              <p className="text-xs font-semibold text-emerald-600">{metric.delta}</p>
              <p className="mt-1 text-xs text-slate-500">{metric.caption}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="lg:col-span-1 space-y-4">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          Campaign highlights
        </h3>
        <ul className="space-y-3">
          {campaignHighlights.map((highlight) => (
            <li key={highlight.title} className="rounded-xl border border-slate-200/70 bg-white px-4 py-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-900">{highlight.title}</p>
                <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-600">
                  {highlight.stat}
                </span>
              </div>
              <p className="mt-2 text-xs text-slate-600">{highlight.description}</p>
            </li>
          ))}
        </ul>

        <div className="rounded-xl border border-slate-200/70 bg-white px-4 py-4">
          <p className="text-sm font-semibold text-slate-900">Creator retention map</p>
          <ul className="mt-3 space-y-3">
            {retentionBreakdown.map((segment) => (
              <li key={segment.segment}>
                <div className="flex items-center justify-between text-xs font-medium text-slate-600">
                  <span>{segment.segment}</span>
                  <span>{segment.percentage}%</span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-indigo-500"
                    style={{ width: `${segment.percentage}%` }}
                  />
                </div>
                <p className="mt-1 text-xs text-slate-500">{segment.insight}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-4 rounded-xl border border-indigo-200 bg-indigo-50 p-5">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-indigo-500">
            Playbook pulse
          </p>
          <h3 className="mt-2 text-2xl font-semibold text-indigo-900">
            “Audience is leaning into systems content—ship more behind-the-scenes reels.”
          </h3>
          <p className="mt-3 text-sm text-indigo-900/70">
            Bot auto-clusters top-performing hooks and DMs to surface the next play.
          </p>
        </div>
        <div className="rounded-lg border border-indigo-200 bg-white px-4 py-3 text-sm text-indigo-900">
          <p className="font-semibold">Action items</p>
          <ul className="mt-2 list-disc space-y-1 pl-4 text-xs">
            <li>Spin up Tuesday livestream with creator partners.</li>
            <li>Auto-label DMs asking for pricing into “Hot leads”.</li>
            <li>Repurpose top carousel into newsletter hero.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
